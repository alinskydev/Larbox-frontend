import { type ReactNode, Suspense } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { menu } from '@/config/menu';
import { getTranslator } from '@/utils/locale';
import { getPermissions, getUser } from '@/utils/user';

export default async function PanelLayout({ children }: { children: ReactNode }): Promise<ReactNode> {
    const __ = await getTranslator();
    const user = await getUser();
    const can = await getPermissions();

    const availableMenu = Object.entries(menu).filter(([url]) => can(`${url}/index`));

    return (
        <div className="md:flex">
            <Sidebar menu={availableMenu} username={user.username} />

            <main className="mx-auto max-w-7xl min-w-0 flex-1 space-y-5 p-4 md:p-8">
                <Suspense fallback={<p className="text-gray-600">{__('Загрузка…')}</p>}>{children}</Suspense>
            </main>
        </div>
    );
}
