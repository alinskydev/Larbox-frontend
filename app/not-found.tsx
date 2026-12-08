import Link from 'next/link';
import type { ReactNode } from 'react';
import PageTitle from '@/components/layout/PageTitle';
import { getTranslator } from '@/utils/locale';

export default async function NotFoundPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageTitle>{__('Страница не найдена')}</PageTitle>
            <Link href="/" className="font-medium text-teal-700 hover:underline">
                {__('На главную')}
            </Link>
        </main>
    );
}
