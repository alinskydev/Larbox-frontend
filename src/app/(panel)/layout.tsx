import { cookies } from 'next/headers';
import { type ReactNode, Suspense } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import UserProvider from '@/components/providers/UserProvider';
import { adminTokenCookie } from '@/lib/config/app';
import type { CurrentUser } from '@/lib/models/user';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function PanelLayout({ children }: { children: ReactNode }): Promise<ReactNode> {
    const __ = await getTranslator();
    const cookieStore = await cookies();
    const user = await get<CurrentUser>('common/user/profile');
    const isMasked = Boolean(cookieStore.get(adminTokenCookie.name)?.value);

    return (
        <UserProvider user={user} isMasked={isMasked}>
            <div className="md:flex">
                <Sidebar />

                <main className="mx-auto max-w-7xl min-w-0 flex-1 space-y-5 p-4 md:p-8">
                    <Suspense fallback={<p className="text-gray-600">{__('Загрузка…')}</p>}>{children}</Suspense>
                </main>
            </div>
        </UserProvider>
    );
}
