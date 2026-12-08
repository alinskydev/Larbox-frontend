import Link from 'next/link';
import type { ReactNode } from 'react';
import PageTitle from '@/components/layout/PageTitle';
import { getTranslator } from '@/utils/locale';

interface Props {
    title: string;
    backUrl?: string;
    children?: ReactNode;
}

export default async function PageHeader({ title, backUrl, children }: Props): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <header className="space-y-1">
            {backUrl && (
                <Link href={backUrl} className="text-gray-600 hover:text-teal-700">
                    ← {__('Назад')}
                </Link>
            )}

            <div className="flex flex-wrap items-center gap-3">
                <PageTitle>{title}</PageTitle>
                {children}
            </div>
        </header>
    );
}
