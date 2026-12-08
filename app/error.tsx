'use client';

import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function ErrorPage({ error }: { error: Error & { digest?: string } }): ReactNode {
    const { __ } = useLocale();

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageHeader title={__('Не удалось загрузить страницу')} />
            <p className="text-gray-600">{__(error.digest ?? '')}</p>
            <a href="" className="font-medium text-teal-700 hover:underline">
                {__('Попробовать снова')}
            </a>
        </main>
    );
}
