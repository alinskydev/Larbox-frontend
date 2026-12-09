import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import { getTranslator } from '@/lib/utils/locale';

export default async function ForbiddenPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageHeader title={__('Нет доступа к разделу')} />
            <p className="text-gray-600">{__('Обратитесь к администратору, чтобы получить доступ')}</p>
        </>
    );
}
