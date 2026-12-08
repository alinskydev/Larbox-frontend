import type { ReactNode } from 'react';
import { appName } from '@/config/app';

export default function PageTitle({ children }: { children: string }): ReactNode {
    return (
        <>
            <title>{`${children} | ${appName}`}</title>
            <h1 className="min-w-48 flex-1 text-2xl font-semibold wrap-anywhere">{children}</h1>
        </>
    );
}
