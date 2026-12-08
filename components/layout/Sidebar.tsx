'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useLocale } from '@/components/layout/LocaleProvider';
import LocaleSwitcher from '@/components/layout/LocaleSwitcher';
import Logo from '@/components/layout/Logo';
import { logout } from '@/utils/actions/auth';

interface Props {
    menu: [url: string, label: string][];
    username: string;
}

export default function Sidebar({ menu, username }: Props): ReactNode {
    const { __ } = useLocale();
    const pathname = usePathname();

    function isActive(url: string): boolean {
        return `${pathname}/`.startsWith(`/${url}/`);
    }

    return (
        <aside className="flex flex-col gap-4 bg-teal-950 p-4 text-teal-100 md:sticky md:top-0 md:h-screen md:w-60 md:gap-8">
            <Logo />

            <nav className="flex gap-1 overflow-auto font-medium *:shrink-0 md:flex-1 md:flex-col">
                {menu.map(([url, label]) => (
                    <Link
                        key={url}
                        href={`/${url}`}
                        aria-current={isActive(url) && 'page'}
                        className="rounded-lg px-3 py-2 -outline-offset-2 hover:bg-teal-900 aria-[current=page]:bg-teal-800"
                    >
                        {__(label)}
                    </Link>
                ))}
            </nav>

            <form action={logout} className="absolute top-4 right-4 flex gap-3 md:static md:flex-col md:items-start">
                <LocaleSwitcher />
                <span className="px-2 wrap-anywhere max-md:hidden">{username}</span>
                <button className="rounded-md px-2 py-1 font-medium hover:bg-teal-900">{__('Выйти')}</button>
            </form>
        </aside>
    );
}
