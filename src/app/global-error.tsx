'use client';

import type { ComponentProps, ReactNode } from 'react';
import ErrorPage from '@/app/error';
import { defaultLocale } from '@/lib/config/app';
import '@/assets/globals.css';

export default function GlobalErrorPage(props: ComponentProps<typeof ErrorPage>): ReactNode {
    return (
        <html lang={defaultLocale}>
            <body className="bg-gray-50 text-sm text-gray-900 accent-teal-700">
                <ErrorPage {...props} />
            </body>
        </html>
    );
}
