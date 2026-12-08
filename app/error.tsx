'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/layout/LocaleProvider';
import PageTitle from '@/components/layout/PageTitle';

interface Props {
    error: Error & { digest?: string };
}

export default function ErrorPage({ error }: Props): ReactNode {
    const { __ } = useLocale();

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageTitle>{__('Не удалось загрузить страницу')}</PageTitle>
            <p className="text-gray-600">{__(error.digest ?? '')}</p>
            <a href="" className="font-medium text-teal-700 hover:underline">
                {__('Попробовать снова')}
            </a>
        </main>
    );
}
