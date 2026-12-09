'use client';

import type { ReactNode } from 'react';
import Button, { type ButtonColor } from '@/components/elements/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useToast } from '@/components/providers/ToastProvider';
import type { ApiError, ApiFile } from '@/lib/types/response';
import { downloadFile } from '@/lib/utils/actions';
import type { Params } from '@/lib/utils/query';
import { useRequest } from '@/lib/utils/useRequest';

interface Props {
    url: string;
    params?: Params;
    color?: ButtonColor;
    title?: string;
    children: ReactNode;
}

export default function ResourceDownloadButton({ url, params = {}, color, title, children }: Props): ReactNode {
    const { __ } = useLocale();
    const toast = useToast();
    const { isPending, send } = useRequest();

    function save(data: ApiFile | ApiError): void {
        if (!('content' in data)) {
            toast(data.message);
            return;
        }

        const link = document.createElement('a');
        link.href = `data:${data.type};base64,${data.content}`;
        link.download = data.name;
        link.click();
    }

    function download(): void {
        send(
            async () => {
                const response = await downloadFile(url, params);

                if (response.ok) save(response.data);

                return response;
            },
            () => {},
        );
    }

    return (
        <Button type="button" color={color} title={title && __(title)} disabled={isPending} onClick={download}>
            {children}
        </Button>
    );
}
