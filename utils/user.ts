import { cache } from 'react';
import type { CurrentUser } from '@/models/user';
import { get } from '@/utils/api';

export const getUser: () => Promise<CurrentUser> = cache(() => get<CurrentUser>('common/user/profile'));

export async function getPermissions(): Promise<(url: string) => boolean> {
    const user = await getUser();
    const routeNames = Object.values(user.all_role_routes);

    return (url) => routeNames.includes(url.replaceAll('/', '.'));
}
