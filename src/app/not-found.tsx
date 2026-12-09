import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import TextLink from '@/components/elements/TextLink';
import { getTranslator } from '@/lib/utils/locale';

export default async function NotFoundPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageHeader title={__('Страница не найдена')} />
            <TextLink href="/">{__('На главную')}</TextLink>
        </main>
    );
}
