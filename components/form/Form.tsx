'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode, SubmitEvent } from 'react';
import FormScope from '@/components/form/FormScope';
import HiddenInput from '@/components/inputs/HiddenInput';
import { useToast } from '@/components/providers/ToastProvider';
import type { ApiResponse } from '@/types/response';
import { useRequest } from '@/utils/useRequest';

interface Props {
    action: (data: FormData) => Promise<ApiResponse>;
    redirectUrl: string;
    record?: object;
    successText?: string;
    children: ReactNode;
}

export default function Form({
    action,
    redirectUrl,
    record = {},
    successText = 'Изменения сохранены',
    children,
}: Props): ReactNode {
    const toast = useToast();
    const { errors, send } = useRequest();
    const router = useRouter();

    function succeed(): void {
        if (successText) toast(successText);
        router.replace(redirectUrl);
    }

    function submit(event: SubmitEvent<HTMLFormElement>): void {
        event.preventDefault();

        const data = new FormData(event.currentTarget);

        for (const input of event.currentTarget.querySelectorAll<HTMLInputElement>('[data-skip-empty]')) {
            if (input.value === '') data.delete(input.name);
        }

        send(() => action(data), succeed);
    }

    return (
        <FormScope record={record} errors={errors}>
            <form method="post" className="@container space-y-5" onSubmit={submit}>
                <HiddenInput name="updated_at" />
                {children}
            </form>
        </FormScope>
    );
}
