import { beforeEach, describe, expect, it } from 'vitest';
import { clearEntries, getEntries, recordRequest } from '@/lib/utils/debug';

beforeEach(() => {
    clearEntries();
});

describe('recordRequest', () => {
    it('records the request with the method from the form and the formatted response', async () => {
        const body = new FormData();
        body.append('_method', 'PUT');
        body.append('name', 'Larbox');

        await recordRequest(
            'POST',
            'admin/company/company/1?with[]=credential',
            { 'Accept-Language': 'en' },
            Response.json({ id: 1 }),
            120,
            body,
        );

        expect(getEntries()[0]).toMatchObject({
            method: 'PUT',
            path: 'admin/company/company/1',
            requestHeaders: 'Accept-Language: en',
            params: 'with[]: credential\n_method: PUT\nname: Larbox',
            status: 200,
            duration: 120,
            response: '{\n    "id": 1\n}',
        });
    });

    it('hides the token', async () => {
        await recordRequest(
            'GET',
            'common/system',
            { 'Accept-Language': 'en', Authorization: 'Bearer 3|token' },
            Response.json({}),
            10,
        );

        expect(getEntries()[0]?.requestHeaders).toBe('Accept-Language: en\nAuthorization: ***');
    });

    it('hides the passwords and the token of the response', async () => {
        const body = new FormData();
        body.append('password', 'secret123');
        body.append('credential.store.new_password', '');

        await recordRequest('PUT', 'common/user/profile', {}, Response.json({ token: 'Bearer 3|token' }), 10, body);

        expect(getEntries()[0]).toMatchObject({
            params: 'password: ***\ncredential.store.new_password: ',
            response: '{\n    "token": "***"\n}',
        });
    });

    it('shows the names of the sent files', async () => {
        const body = new FormData();
        body.append('logo', new File(['image'], 'logo.png'));

        await recordRequest('POST', 'admin/company/company', {}, Response.json({}), 10, body);

        expect(getEntries()[0]?.params).toBe('logo: logo.png');
    });

    it('keeps the response that is not JSON as it is', async () => {
        await recordRequest('GET', 'common/system', {}, new Response('<h1>Error</h1>', { status: 500 }), 5);

        expect(getEntries()[0]).toMatchObject({ method: 'GET', status: 500, response: '<h1>Error</h1>' });
    });

    it('keeps the last 500 requests with the newest first', async () => {
        for (let index = 0; index <= 500; index++) {
            await recordRequest('GET', `common/system/${index}`, {}, new Response(''), 0);
        }

        expect(getEntries()).toHaveLength(500);
        expect(getEntries()[0]?.path).toBe('common/system/500');
    });
});

describe('getEntries', () => {
    it('returns a copy that does not change the recorded requests', async () => {
        await recordRequest('GET', 'common/system', {}, Response.json({}), 10);

        getEntries().splice(0);

        expect(getEntries()).toHaveLength(1);
    });
});

describe('clearEntries', () => {
    it('removes all recorded requests', async () => {
        await recordRequest('GET', 'common/system', {}, Response.json({}), 10);

        clearEntries();

        expect(getEntries()).toHaveLength(0);
    });
});
