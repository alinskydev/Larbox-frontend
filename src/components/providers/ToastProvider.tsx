'use client';

import { createContext, type ReactNode, use, useRef, useState } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';

type ToastColor = 'success' | 'error';
type ShowToast = (text: string, color?: ToastColor) => void;

interface Toast {
    id: number;
    text: string;
    color: ToastColor;
}

const colors: Record<ToastColor, string> = {
    success: 'bg-teal-700',
    error: 'bg-red-700',
};

const ToastContext = createContext<ShowToast>(() => {});

export function useToast(): ShowToast {
    return use(ToastContext);
}

export default function ToastProvider({ children }: { children: ReactNode }): ReactNode {
    const { __ } = useLocale();
    const [toasts, setToasts] = useState<Toast[]>([]);
    const lastId = useRef(0);

    function toast(text: string, color: ToastColor = 'success'): void {
        const id = ++lastId.current;

        setToasts((toasts) => [...toasts, { id, text: __(text), color }]);

        setTimeout(() => close(id), color === 'success' ? 6000 : 5000);
    }

    function close(id: number): void {
        setToasts((toasts) => toasts.filter((toast) => toast.id !== id));
    }

    return (
        <ToastContext value={toast}>
            {children}

            <div className="fixed right-4 bottom-4 z-10 ml-4 max-w-md space-y-2" aria-live="polite">
                {toasts.map(({ id, text, color }) => (
                    <div
                        key={id}
                        role={color === 'error' ? 'alert' : undefined}
                        className={`flex items-start gap-3 rounded-lg px-4 py-3 text-white shadow-lg ${colors[color]}`}
                    >
                        <span className="flex-1">{text}</span>
                        {color === 'error' && (
                            <button
                                type="button"
                                title={__('Закрыть')}
                                className="-my-1 -mr-2 rounded-md px-2 py-1 hover:bg-red-800"
                                onClick={() => close(id)}
                            >
                                ×
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </ToastContext>
    );
}
