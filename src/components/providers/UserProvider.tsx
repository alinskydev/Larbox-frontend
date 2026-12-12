'use client';

import { createContext, type ReactNode, use } from 'react';
import type { CurrentUser } from '@/lib/models/user';

interface UserState {
    username: string;
    isSuperadmin: boolean;
    isMasked: boolean;
    can: (permission: string) => boolean;
}

interface Props {
    user: CurrentUser;
    isMasked?: boolean;
    children: ReactNode;
}

const UserContext = createContext<UserState>({ username: '', isSuperadmin: false, isMasked: false, can: () => false });

export function useUser(): UserState {
    return use(UserContext);
}

export default function UserProvider({ user, isMasked = false, children }: Props): ReactNode {
    const routeNames = Object.values(user.all_role_routes);

    function can(permission: string): boolean {
        return routeNames.includes(permission.replaceAll('/', '.'));
    }

    return (
        <UserContext value={{ username: user.username, isSuperadmin: user.id === 1, isMasked, can }}>
            {children}
        </UserContext>
    );
}
