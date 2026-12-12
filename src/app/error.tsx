'use client';

import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import { useLocale } from '@/components/providers/LocaleProvider';

interface Props {
    error: Error & { digest?: string };
    retry: () => void;
}

export default function ErrorPage({ error, retry }: Props): ReactNode {
    const { __ } = useLocale();
    const digest = error.digest ?? '';
    const isHash = /^\d+$/.test(digest);

    return (
        <main className="grid min-h-screen place-content-center gap-3 p-8 text-center">
            <PageHeader title={__('Не удалось загрузить страницу')} />
            {digest && !isHash && <p className="text-gray-600">{__(digest)}</p>}
            <Button type="button" color="link" className="justify-self-center" onClick={retry}>
                {__('Попробовать снова')}
            </Button>
        </main>
    );
}
