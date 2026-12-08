'use server';

import { cookies } from 'next/headers';

const year = 60 * 60 * 24 * 365;

export async function setLocale(locale: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set('locale', locale, { maxAge: year });
}
