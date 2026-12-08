'use client';

import { createContext, type ReactNode, use, useCallback, useRef, useState } from 'react';
import { useLocale } from '@/components/layout/LocaleProvider';

const colors = {
    success: 'bg-teal-700',
    error: 'bg-red-700',
};

type ToastColor = keyof typeof colors;
type ShowToast = (text: string, color?: ToastColor) => void;

interface Toast {
    id: number;
    text: string;
    color: ToastColor;
}

const ToastContext = createContext<ShowToast>(() => {});

export function useToast(): ShowToast {
    return use(ToastContext);
}

export default function ToastProvider({ children }: { children: ReactNode }): ReactNode {
    const { __ } = useLocale();
    const [toasts, setToasts] = useState<Toast[]>([]);
    const lastId = useRef(0);

    const toast = useCallback<ShowToast>(
        (text, color = 'success') => {
            const id = ++lastId.current;

            setToasts((toasts) => [...toasts, { id, text: __(text), color }]);
            setTimeout(() => setToasts((toasts) => toasts.filter((toast) => toast.id !== id)), 6000);
        },
        [__],
    );

    return (
        <ToastContext value={toast}>
            {children}

            <div className="fixed right-4 bottom-4 z-10 ml-4 max-w-md space-y-2" aria-live="polite">
                {toasts.map(({ id, text, color }) => (
                    <div key={id} className={`rounded-lg px-4 py-3 text-white shadow-lg ${colors[color]}`}>
                        {text}
                    </div>
                ))}
            </div>
        </ToastContext>
    );
}
