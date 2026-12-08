'use client';

import { createContext, type ReactNode, use } from 'react';
import type { CurrentUser } from '@/models/user';

interface UserState {
    username: string;
    isSuperadmin: boolean;
    can: (permission: string) => boolean;
}

interface Props {
    user: CurrentUser;
    children: ReactNode;
}

const UserContext = createContext<UserState>({ username: '', isSuperadmin: false, can: () => false });

export function useUser(): UserState {
    return use(UserContext);
}

export default function UserProvider({ user, children }: Props): ReactNode {
    const routeNames = Object.values(user.all_role_routes);

    function can(permission: string): boolean {
        return routeNames.includes(permission.replaceAll('/', '.'));
    }

    return (
        <UserContext value={{ username: user.username, isSuperadmin: user.id === 1, can }}>{children}</UserContext>
    );
}
