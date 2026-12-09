'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useToast } from '@/components/providers/ToastProvider';
import { sendRequest } from '@/lib/utils/actions';
import { useRequest } from '@/lib/utils/useRequest';

interface Props {
    url: string;
    productId: number;
}

export default function RemoveProductButton({ url, productId }: Props): ReactNode {
    const { __ } = useLocale();
    const toast = useToast();
    const { isPending, send } = useRequest();
    const router = useRouter();

    function succeed(): void {
        toast('Изменения сохранены');
        router.replace(window.location.href, { scroll: false });
    }

    function remove(): void {
        if (!confirm(__('Убрать товар из оприходования?'))) return;

        const data = new FormData();
        data.append('product_ids.0', String(productId));

        send((submissionId) => sendRequest('PATCH', url, data, submissionId), succeed);
    }

    return (
        <Button type="button" color="danger" title={__('Убрать')} disabled={isPending} onClick={remove}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className="size-5">
                <path d="M2 4h12M6 4V2h4v2M3.5 4l.5 10h8l.5-10M6.5 7v4M9.5 7v4" />
            </svg>
        </Button>
    );
}
