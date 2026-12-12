import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import { adminTokenCookie, tokenCookie } from '@/lib/config/app';
import { authAs, downloadFile, logout, saveToken, searchRecords, sendRequest, setLocale } from '@/lib/utils/actions';
import { request } from '@/lib/utils/api';

vi.unmock('@/lib/utils/actions');
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

describe('sendRequest', () => {
    it('sends the form with the method and the API names of the fields without the empty files', async () => {
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: {} });

        const data = new FormData();
        data.append('director.username', 'director@local.host');
        data.append('rows.0.title', 'First');
        data.append('logo', new File([], ''));

        await sendRequest('PUT', 'admin/company/company/1', data, 'submission');

        const [method, url, body] = vi.mocked(request).mock.calls[0]!;

        expect([method, url]).toEqual(['POST', 'admin/company/company/1']);
        expect([...body!]).toEqual([
            ['_method', 'PUT'],
            ['director[username]', 'director@local.host'],
            ['rows[0][title]', 'First'],
        ]);
    });

    it('makes the same idempotency key only for the same submission and data', async () => {
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: {} });

        for (const [name, submissionId] of [
            ['Larbox', 'first'],
            ['Larbox', 'first'],
            ['Larbox', 'second'],
            ['Other', 'first'],
        ] as const) {
            const data = new FormData();
            data.append('name', name);

            await sendRequest('POST', 'admin/company/company', data, submissionId);
        }

        const [first, repeated, otherSubmission, otherData] = vi.mocked(request).mock.calls.map(([, , , key]) => key);

        expect(repeated).toBe(first);
        expect(otherSubmission).not.toBe(first);
        expect(otherData).not.toBe(first);
    });

    it('sends the files and makes the idempotency key from their content', async () => {
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: {} });

        for (const content of ['first', 'first', 'second']) {
            const data = new FormData();
            data.append('logo', new File([content], 'logo.png'));

            await sendRequest('POST', 'admin/company/company', data, 'submission');
        }

        const [first, repeated, otherContent] = vi.mocked(request).mock.calls.map(([, , , key]) => key);
        const logo = vi.mocked(request).mock.calls[0]![2]!.get('logo') as File;

        expect(logo.name).toBe('logo.png');
        expect(await logo.text()).toBe('first');
        expect(repeated).toBe(first);
        expect(otherContent).not.toBe(first);
    });

    it('refreshes the layout when the session has expired', async () => {
        vi.mocked(request).mockResolvedValue({ ok: false, status: 401, data: { message: 'Unauthenticated' } });

        await sendRequest('POST', 'admin/company/company', new FormData(), 'submission');

        expect(revalidatePath).toHaveBeenCalledWith('/', 'layout');
    });
});

describe('searchRecords', () => {
    it('searches by the field with the params and the page', async () => {
        vi.mocked(request).mockResolvedValue({
            ok: true,
            status: 200,
            data: { data: [{ id: 1, name: 'Larbox' }], meta: { current_page: 2, last_page: 2, total: 21 } },
        });

        const response = await searchRecords('admin/company/company', 'name', { 'filter.is_root': '0' }, 'Lar', 2);

        expect(request).toHaveBeenCalledWith(
            'GET',
            'admin/company/company?filter%5Bis_root%5D=0&filter%5Bname%5D=Lar&page=2',
        );
        expect(response.data).toEqual([{ id: 1, name: 'Larbox' }]);
    });

    it('names a record by the fallback field when its field is blank', async () => {
        vi.mocked(request).mockResolvedValue({
            ok: true,
            status: 200,
            data: {
                data: [
                    { id: 1, value: ' ', username: 'admin' },
                    { id: 2, value: 'Petrov Ivan', username: 'ivan' },
                ],
                meta: { current_page: 1, last_page: 1, total: 2 },
            },
        });

        const response = await searchRecords('common/record/user', 'value', {}, '', 1, 'username');

        expect(response.data).toEqual([
            { id: 1, name: 'admin' },
            { id: 2, name: 'Petrov Ivan' },
        ]);
    });

    it('returns the failed response as it is', async () => {
        const failedResponse = { ok: false, status: 403, data: { message: 'Forbidden' } } as const;
        vi.mocked(request).mockResolvedValue(failedResponse);

        expect(await searchRecords('admin/company/company', 'name', {})).toEqual(failedResponse);
        expect(revalidatePath).not.toHaveBeenCalled();
    });

    it('refreshes the layout when the session has expired', async () => {
        vi.mocked(request).mockResolvedValue({ ok: false, status: 401, data: { message: 'Unauthenticated' } });

        await searchRecords('admin/company/company', 'name', {});

        expect(revalidatePath).toHaveBeenCalledWith('/', 'layout');
    });
});

describe('downloadFile', () => {
    it('requests the file with the API query', async () => {
        const file = { name: 'products.xlsx', type: 'application/xlsx', content: 'UERG' };
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: file });

        const response = await downloadFile('company/product/product', { 'filter.name': 'Pen', format: 'excel' });

        expect(response.data).toEqual(file);
        expect(request).toHaveBeenCalledWith('GET', 'company/product/product?filter%5Bname%5D=Pen&format=excel');
        expect(revalidatePath).not.toHaveBeenCalled();
    });

    it('refreshes the layout when the session has expired', async () => {
        vi.mocked(request).mockResolvedValue({ ok: false, status: 401, data: { message: 'Unauthenticated' } });

        await downloadFile('company/product/product');

        expect(revalidatePath).toHaveBeenCalledWith('/', 'layout');
    });
});

describe('saveToken', () => {
    it('saves the token in the HTTP only token cookie', async () => {
        await saveToken('1|token');

        expect((await cookies()).set).toHaveBeenCalledWith(
            tokenCookie.name,
            '1|token',
            expect.objectContaining({ httpOnly: true, secure: tokenCookie.secure }),
        );
    });
});

describe('authAs', () => {
    it('keeps the token of the admin and saves the token of the user', async () => {
        (await cookies()).set(tokenCookie.name, 'Bearer 1|admin');

        await authAs('Bearer 2|user');

        expect(request).not.toHaveBeenCalled();
        expect((await cookies()).get(adminTokenCookie.name)?.value).toBe('Bearer 1|admin');
        expect((await cookies()).get(tokenCookie.name)?.value).toBe('Bearer 2|user');
        expect((await cookies()).set).toHaveBeenCalledWith(
            adminTokenCookie.name,
            'Bearer 1|admin',
            expect.objectContaining({ httpOnly: true, secure: adminTokenCookie.secure }),
        );
    });

    it('revokes the token of the previous user and keeps the first token of the admin', async () => {
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: {} });
        (await cookies()).set(adminTokenCookie.name, 'Bearer 1|admin');
        (await cookies()).set(tokenCookie.name, 'Bearer 2|user');

        await authAs('Bearer 3|user');

        expect(request).toHaveBeenCalledWith('POST', 'common/auth/logout');
        expect((await cookies()).get(adminTokenCookie.name)?.value).toBe('Bearer 1|admin');
        expect((await cookies()).get(tokenCookie.name)?.value).toBe('Bearer 3|user');
    });
});

describe('logout', () => {
    it('returns the token of the admin and opens the users', async () => {
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: {} });
        (await cookies()).set(adminTokenCookie.name, 'Bearer 1|admin');
        (await cookies()).set(tokenCookie.name, 'Bearer 2|user');

        await expect(logout()).rejects.toThrow('NEXT_REDIRECT');

        expect(request).toHaveBeenCalledWith('POST', 'common/auth/logout');
        expect((await cookies()).get(tokenCookie.name)?.value).toBe('Bearer 1|admin');
        expect((await cookies()).delete).toHaveBeenCalledWith(adminTokenCookie);
        expect((await cookies()).get(adminTokenCookie.name)).toBeUndefined();
        expect(redirect).toHaveBeenCalledWith('/admin/user/user');
    });

    it('removes the token and redirects to the sign-in page even without the connection', async () => {
        vi.mocked(request).mockRejectedValue(new Error('fetch failed'));
        (await cookies()).set('token', '1|token');

        await expect(logout()).rejects.toThrow('NEXT_REDIRECT');

        expect(request).toHaveBeenCalledWith('POST', 'common/auth/logout');
        expect((await cookies()).delete).toHaveBeenCalledWith(tokenCookie);
        expect((await cookies()).get('token')).toBeUndefined();
        expect(redirect).toHaveBeenCalledWith('/common/auth/login');
    });
});

describe('setLocale', () => {
    it('saves the locale in the cookie', async () => {
        await setLocale('uz');

        expect((await cookies()).get('locale')?.value).toBe('uz');
    });
});
