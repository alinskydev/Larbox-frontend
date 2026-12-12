import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import { request } from '@/lib/utils/api';
import { getSystem } from '@/lib/utils/system';

const system = {
    enums: { company: { status: { active: 'Активна' } } },
    translations: { fields: { name: 'Название' } },
};

describe('getSystem', () => {
    it('returns the empty system to the guest without a request', async () => {
        expect(await getSystem()).toEqual({ enums: {}, translations: { fields: {} } });
        expect(request).not.toHaveBeenCalled();
    });

    it('returns the system of the user', async () => {
        vi.mocked(request).mockResolvedValue({ ok: true, status: 200, data: system });
        (await cookies()).set('token', '1|token');

        expect(await getSystem()).toEqual(system);
        expect(request).toHaveBeenCalledWith('GET', 'common/system');
    });

    it('redirects to the sign-in page when the session has expired', async () => {
        vi.mocked(request).mockResolvedValue({ ok: false, status: 401, data: { message: 'Unauthenticated' } });
        (await cookies()).set('token', '1|token');

        await expect(getSystem()).rejects.toThrow('NEXT_REDIRECT');
        expect(redirect).toHaveBeenCalledWith('/common/auth/login');
    });

    it('marks the empty system as failed on other errors', async () => {
        vi.mocked(request).mockResolvedValue({ ok: false, status: 500, data: { message: 'Server error' } });
        (await cookies()).set('token', '1|token');

        expect(await getSystem()).toEqual({ enums: {}, translations: { fields: {} }, isFailed: true });
    });
});
