'use client';

import { useOptimistic, useState } from 'react';
import { useToast } from '@/components/providers/ToastProvider';
import { sendRequest } from '@/lib/utils/actions';
import { useRequest } from '@/lib/utils/useRequest';

interface HttpValueState {
    value: string;
    isPending: boolean;
    change: (value: string) => void;
}

export function useHttpValue(url: string, initialValue: string): HttpValueState {
    const toast = useToast();
    const { isPending, send } = useRequest();
    const [savedValue, setSavedValue] = useState(initialValue);
    const [value, setValue] = useOptimistic(savedValue);

    function change(newValue: string): void {
        function request(submissionId: string): ReturnType<typeof sendRequest> {
            setValue(newValue);
            return sendRequest('PATCH', `${url}/${newValue}`, new FormData(), submissionId);
        }

        function succeed(): void {
            setSavedValue(newValue);
            toast('Изменения сохранены');
        }

        send(request, succeed);
    }

    return { value, isPending, change };
}
