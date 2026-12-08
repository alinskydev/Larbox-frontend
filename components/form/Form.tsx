'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode, SubmitEvent } from 'react';
import FormScope from '@/components/form/FormScope';
import HiddenInput from '@/components/inputs/HiddenInput';
import Button from '@/components/layout/Button';
import { useLocale } from '@/components/layout/LocaleProvider';
import { useToast } from '@/components/layout/ToastProvider';
import { useUser } from '@/components/layout/UserProvider';
import type { ApiResponse } from '@/types/response';
import { useRequest } from '@/utils/useRequest';

interface Props {
    action: (data: FormData) => Promise<ApiResponse>;
    redirectUrl: string;
    record?: object;
    successText?: string;
    submitLabel?: string;
    permission?: string;
    children: ReactNode;
}

export default function Form({
    action,
    redirectUrl,
    record = {},
    successText = 'Изменения сохранены',
    submitLabel = 'Сохранить',
    permission,
    children,
}: Props): ReactNode {
    const { __ } = useLocale();
    const { can } = useUser();
    const toast = useToast();
    const { errors, isPending, send } = useRequest();
    const router = useRouter();

    const isDisabled = permission !== undefined && !can(permission);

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
            <form method="post" className="@container" onSubmit={submit}>
                <fieldset className="min-w-0 space-y-5" disabled={isDisabled}>
                    <HiddenInput name="updated_at" />
                    {children}

                    <div className="grid @md:justify-start">
                        <Button color="primary" disabled={isPending}>
                            {__(submitLabel)}
                        </Button>
                    </div>
                </fieldset>
            </form>
        </FormScope>
    );
}
