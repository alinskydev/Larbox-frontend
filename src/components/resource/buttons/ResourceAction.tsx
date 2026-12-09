'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import Button, { type ButtonColor } from '@/components/elements/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useToast } from '@/components/providers/ToastProvider';
import type { HttpMethod } from '@/lib/types/request';
import { sendRequest } from '@/lib/utils/actions';
import { useRequest } from '@/lib/utils/useRequest';

interface Props {
    method: HttpMethod;
    url: string;
    color?: ButtonColor;
    title?: string;
    confirmText?: string;
    children: ReactNode;
}

export default function ResourceAction({ method, url, color, title, confirmText, children }: Props): ReactNode {
    const { __ } = useLocale();
    const toast = useToast();
    const { isPending, send } = useRequest();
    const router = useRouter();

    function succeed(): void {
        toast('Изменения сохранены');
        router.replace(window.location.href, { scroll: false });
    }

    function process(): void {
        if (confirmText && !confirm(__(confirmText))) return;

        send((submissionId) => sendRequest(method, url, new FormData(), submissionId), succeed);
    }

    return (
        <Button type="button" color={color} title={title && __(title)} disabled={isPending} onClick={process}>
            {children}
        </Button>
    );
}
