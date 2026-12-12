'use client';

import { useLinkStatus } from 'next/link';
import { type ReactNode, useEffect } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function LinkStatus({ children }: { children: ReactNode }): ReactNode {
    const { __ } = useLocale();
    const { pending } = useLinkStatus();

    useEffect(() => {
        if (!pending) return;

        function blockClick(event: MouseEvent): void {
            event.preventDefault();
            event.stopPropagation();
        }

        window.addEventListener('click', blockClick, true);

        return () => window.removeEventListener('click', blockClick, true);
    }, [pending]);

    return (
        <>
            <span className={pending ? 'opacity-60 transition-opacity delay-100' : undefined}>{children}</span>
            {pending && (
                <span
                    role="progressbar"
                    aria-label={__('Загрузка…')}
                    className="pointer-events-none fixed top-0 left-0 z-50 h-1 w-9/10 bg-teal-600 transition-[width] delay-100 duration-3000 ease-out starting:w-0"
                />
            )}
        </>
    );
}
