'use client';

import { useLocale } from '@/components/layout/LocaleProvider';
import PageTitle from '@/components/layout/PageTitle';

export default function ErrorPage() {
    const { __ } = useLocale();

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageTitle>{__('Не удалось загрузить страницу')}</PageTitle>
            <a href="" className="font-medium text-teal-700 hover:underline">
                {__('Попробовать снова')}
            </a>
        </main>
    );
}
