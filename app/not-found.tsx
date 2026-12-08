import type { ReactNode } from 'react';
import PageTitle from '@/components/layout/PageTitle';
import TextLink from '@/components/layout/TextLink';
import { getTranslator } from '@/utils/locale';

export default async function NotFoundPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageTitle>{__('Страница не найдена')}</PageTitle>
            <TextLink href="/">{__('На главную')}</TextLink>
        </main>
    );
}
