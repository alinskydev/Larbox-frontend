'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { saveToken, sendRequest } from '@/lib/utils/actions';
import { useRequest } from '@/lib/utils/useRequest';

export default function AuthAsButton({ url }: { url: string }): ReactNode {
    const { __ } = useLocale();
    const { isPending, send } = useRequest();
    const router = useRouter();

    function succeed(): void {
        router.replace('/');
        router.refresh();
    }

    function authorize(): void {
        if (!confirm(__('Войти под этим пользователем?'))) return;

        send(async (submissionId) => {
            const response = await sendRequest('PATCH', url, new FormData(), submissionId);

            if (response.ok) await saveToken((response.data as { token: string }).token);

            return response;
        }, succeed);
    }

    return (
        <Button type="button" disabled={isPending} onClick={authorize}>
            {__('Войти под пользователем')}
        </Button>
    );
}
