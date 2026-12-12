'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import LinkStatus from '@/components/elements/LinkStatus';
import { useLocale } from '@/components/providers/LocaleProvider';
import { appName } from '@/lib/config/app';

interface Props {
    title: string;
    backUrl?: string;
    children?: ReactNode;
}

export default function PageHeader({ title, backUrl, children }: Props): ReactNode {
    const { __ } = useLocale();

    return (
        <header className="space-y-1">
            <title>{`${title} | ${appName}`}</title>

            {backUrl && (
                <Link href={backUrl} className="text-gray-600 hover:text-teal-700">
                    <LinkStatus>← {__('Назад')}</LinkStatus>
                </Link>
            )}

            <div className="flex flex-wrap items-center gap-3">
                <h1 className="min-w-48 flex-1 text-2xl font-semibold wrap-anywhere">{title}</h1>
                {children}
            </div>
        </header>
    );
}
