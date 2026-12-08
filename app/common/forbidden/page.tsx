import type { ReactNode } from 'react';
import PageTitle from '@/components/layout/PageTitle';
import PanelLayout from '@/components/layout/PanelLayout';
import { getTranslator } from '@/utils/locale';

export default async function ForbiddenPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <PanelLayout>
            <PageTitle>{__('Нет доступа к разделу')}</PageTitle>
            <p className="text-gray-600">{__('Обратитесь к администратору, чтобы получить доступ')}</p>
        </PanelLayout>
    );
}
