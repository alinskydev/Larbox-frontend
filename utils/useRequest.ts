'use client';

import { useState, useTransition } from 'react';
import { useToast } from '@/components/layout/ToastProvider';
import type { ApiError, ApiResponse } from '@/types/response';

type SendRequest = () => Promise<ApiResponse>;

interface RequestState {
    errors: ApiError['errors'];
    isPending: boolean;
    send: (sendRequest: SendRequest, onSuccess: () => void) => void;
}

export function useRequest(): RequestState {
    const toast = useToast();
    const [errors, setErrors] = useState<ApiError['errors']>({});
    const [isPending, startTransition] = useTransition();

    function send(sendRequest: SendRequest, onSuccess: () => void): void {
        startTransition(async () => {
            const response = await sendRequest().catch(() => null);

            if (!response) {
                toast('Нет связи с сервером', 'error');
                return;
            }

            if (!response.ok) {
                showError(response.data);
                return;
            }

            setErrors({});
            onSuccess();
        });
    }

    function showError({ message, errors }: ApiError): void {
        setErrors(errors);

        if (!errors) {
            toast(message, 'error');
            return;
        }

        for (const [field, messages] of Object.entries(errors)) {
            if (!hasInput(field)) toast(messages[0], 'error');
        }
    }

    return { errors, isPending, send };
}

function hasInput(field: string): boolean {
    return document.getElementById(field) !== null;
}
