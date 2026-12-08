'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { request } from '@/utils/api';

const threeDays = 60 * 60 * 24 * 3;

export async function saveToken(token: string): Promise<void> {
    const cookieStore = await cookies();
    const requestHeaders = await headers();
    const isHttps = requestHeaders.get('x-forwarded-proto') === 'https';

    cookieStore.set('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: isHttps,
        maxAge: threeDays,
    });
}

export async function logout(): Promise<void> {
    await request<unknown>('POST', 'common/auth/logout').catch(() => null);

    const cookieStore = await cookies();
    cookieStore.delete('token');

    redirect('/common/auth/login');
}
