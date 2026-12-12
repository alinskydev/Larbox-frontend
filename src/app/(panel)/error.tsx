'use client';

import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function PanelErrorPage({ retry }: { retry: () => void }): ReactNode {
    const { __ } = useLocale();

    return (
        <div className="grid place-content-center gap-3 py-16 text-center">
            <PageHeader title={__('Не удалось загрузить страницу')} />
            <Button type="button" color="link" className="justify-self-center" onClick={retry}>
                {__('Попробовать снова')}
            </Button>
        </div>
    );
}
