'use client';

import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { useUser } from '@/components/providers/UserProvider';

interface Props {
    permission: string;
    redirectUrl?: string;
    children: ReactNode;
}

export default function Can({ permission, redirectUrl, children }: Props): ReactNode {
    const { can } = useUser();

    if (can(permission)) return children;
    if (redirectUrl) redirect(redirectUrl);

    return null;
}
