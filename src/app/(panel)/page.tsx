'use client';

import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { useUser } from '@/components/providers/UserProvider';
import { menu } from '@/lib/config/menu';

export default function HomePage(): ReactNode {
    const { can } = useUser();
    const router = useRouter();

    useEffect(() => {
        const url = Object.keys(menu).find((url) => can(`${url}/index`));

        router.replace(url ? `/${url}` : '/common/forbidden');
    }, []);

    return null;
}
