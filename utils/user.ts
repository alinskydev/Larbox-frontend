import { cache } from 'react';
import type { Profile } from '@/types/models';
import { get } from '@/utils/api';

export const getUser = cache(() => get<Profile>('common/user/profile'));

export async function getPermissions(): Promise<(url: string) => boolean> {
    const user = await getUser();
    const routes = Object.values(user.all_role_routes);

    return (url) => routes.includes(url.replaceAll('/', '.'));
}
