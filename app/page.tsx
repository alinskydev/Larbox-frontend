import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { menu } from '@/config/menu';
import { getPermissions } from '@/utils/user';

export default async function HomePage(): Promise<ReactNode> {
    const can = await getPermissions();
    const url = Object.keys(menu).find((url) => can(`${url}/index`));

    redirect(url ? `/${url}` : '/common/forbidden');
}
