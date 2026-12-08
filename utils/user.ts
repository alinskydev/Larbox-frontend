import { cache } from 'react';
import type { CurrentUser } from '@/models/user';
import { get } from '@/utils/api';

type CanAccess = (url: string) => boolean;

export const getUser: () => Promise<CurrentUser> = cache(() => get<CurrentUser>('common/user/profile'));

export async function getPermissions(): Promise<CanAccess> {
    const user = await getUser();
    const allowedRoutes = Object.values(user.all_role_routes);

    return (url) => allowedRoutes.includes(toRouteName(url));
}

function toRouteName(url: string): string {
    return url.replaceAll('/', '.');
}
