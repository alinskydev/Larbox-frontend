import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import TextLink from '@/components/elements/TextLink';
import { getTranslator } from '@/lib/utils/locale';

export default async function PanelNotFoundPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <div className="grid place-content-center gap-3 py-16 text-center">
            <PageHeader title={__('Страница не найдена')} />
            <TextLink href="/">{__('На главную')}</TextLink>
        </div>
    );
}
