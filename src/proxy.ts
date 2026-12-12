import { type NextRequest, NextResponse } from 'next/server';
import { adminTokenCookie, apiUrl, tokenCookie } from '@/lib/config/app';

export const config: { matcher: string } = {
    matcher: '/common/auth/login',
};

export async function proxy(request: NextRequest): Promise<NextResponse> {
    const isCrossSite = request.headers.get('Sec-Fetch-Site') === 'cross-site';
    const savedCookies = [tokenCookie, adminTokenCookie].filter((cookie) => request.cookies.get(cookie.name)?.value);

    if (!savedCookies.length || isCrossSite) return NextResponse.next();

    for (const cookie of savedCookies) {
        await fetch(`${apiUrl}/common/auth/logout`, {
            method: 'POST',
            headers: { Accept: 'application/json', Authorization: request.cookies.get(cookie.name)?.value ?? '' },
            signal: AbortSignal.timeout(5 * 1000),
        }).catch(() => null);

        request.cookies.delete(cookie.name);
    }

    const response = NextResponse.next({ request: { headers: request.headers } });

    for (const cookie of savedCookies) response.cookies.delete(cookie);

    return response;
}
