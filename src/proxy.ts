import { type NextRequest, NextResponse } from 'next/server';

export const config: { matcher: string } = {
    matcher: '/common/auth/login',
};

export function proxy(request: NextRequest): NextResponse {
    request.cookies.delete('token');

    const response = NextResponse.next({ request: { headers: request.headers } });

    response.cookies.delete('token');

    return response;
}
