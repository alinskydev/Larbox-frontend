import { type NextRequest, NextResponse } from 'next/server';
import { tokenCookie } from '@/lib/config/app';

export const config: { matcher: string } = {
    matcher: '/common/auth/login',
};

export function proxy(request: NextRequest): NextResponse {
    request.cookies.delete(tokenCookie.name);

    const response = NextResponse.next({ request: { headers: request.headers } });

    response.cookies.delete(tokenCookie);

    return response;
}
