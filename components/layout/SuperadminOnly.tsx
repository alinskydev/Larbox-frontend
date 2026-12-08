'use client';

import type { ReactNode } from 'react';
import { useUser } from '@/components/layout/UserProvider';

export default function SuperadminOnly({ children }: { children: ReactNode }): ReactNode {
    const { isSuperadmin } = useUser();

    return isSuperadmin && children;
}
