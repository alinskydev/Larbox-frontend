import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import { getTranslator } from '@/lib/utils/locale';

export default async function HomePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageHeader title={__('Добро пожаловать')} />

            <div className="rounded-xl border border-gray-200 bg-white p-5 text-gray-600 shadow-xs md:p-6">
                {__('Выберите раздел в меню, чтобы начать работу')}
            </div>
        </>
    );
}
