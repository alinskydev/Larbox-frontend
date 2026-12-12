'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode, SubmitEvent } from 'react';
import FormScope from '@/components/form/FormScope';
import HiddenInput from '@/components/inputs/HiddenInput';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useToast } from '@/components/providers/ToastProvider';
import { maxFilesSizeMb } from '@/lib/config/app';
import type { ApiResponse } from '@/lib/types/response';
import { useRequest } from '@/lib/utils/useRequest';

interface Props {
    action: (data: FormData, submissionId: string) => Promise<ApiResponse>;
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
    const { __ } = useLocale();
    const toast = useToast();
    const { errors, isPending, send } = useRequest();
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

        const files = Array.from(data.values()).filter((value) => value instanceof File);
        const filesSize = files.reduce((size, file) => size + file.size, 0);

        if (filesSize > maxFilesSizeMb * 1024 * 1024) {
            toast(__('Максимальный общий размер файлов: :size МБ', { size: maxFilesSizeMb }), 'error');
            return;
        }

        send((submissionId) => action(data, submissionId), succeed);
    }

    return (
        <FormScope record={record} errors={errors} isPending={isPending}>
            <form method="post" className="@container space-y-5" onSubmit={submit}>
                <HiddenInput name="updated_at" />
                {children}
            </form>
        </FormScope>
    );
}
