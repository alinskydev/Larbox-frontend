'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import LinkStatus from '@/components/elements/LinkStatus';
import LocaleSwitcher from '@/components/layout/LocaleSwitcher';
import Logo from '@/components/layout/Logo';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useUser } from '@/components/providers/UserProvider';
import { menu, superadminMenu } from '@/lib/config/menu';
import { logout } from '@/lib/utils/actions';

export default function Sidebar(): ReactNode {
    const { __ } = useLocale();
    const { username, isSuperadmin, isMasked, can } = useUser();
    const pathname = usePathname();

    const availableMenu = [
        ...Object.entries(menu).filter(([url]) => can(`${url}/index`)),
        ...Object.entries(isSuperadmin ? superadminMenu : {}),
    ];

    function isActive(url: string): boolean {
        return `${pathname}/`.startsWith(`/${url}/`);
    }

    return (
        <aside className="flex flex-col gap-4 bg-teal-950 p-4 text-teal-100 md:sticky md:top-0 md:h-screen md:w-60 md:gap-8">
            <Logo />

            <nav className="flex gap-1 overflow-auto font-medium *:shrink-0 md:flex-1 md:flex-col">
                {availableMenu.map(([url, label]) => (
                    <Link
                        key={url}
                        href={`/${url}`}
                        aria-current={isActive(url) && 'page'}
                        className="rounded-lg px-3 py-2 -outline-offset-2 hover:bg-teal-900 aria-[current=page]:bg-teal-800"
                    >
                        <LinkStatus>{__(label)}</LinkStatus>
                    </Link>
                ))}
            </nav>

            <form action={logout} className="absolute top-4 right-4 flex gap-3 md:static md:flex-col md:items-start">
                <LocaleSwitcher />
                <Link
                    href="/common/user/notification"
                    title={__('Уведомления')}
                    className="rounded-md px-2 py-1 hover:bg-teal-900"
                >
                    <LinkStatus>
                        <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            className="size-5"
                        >
                            <path d="M4 11V7a4 4 0 0 1 8 0v4l1.5 1.5h-11zM6.5 14h3" />
                        </svg>
                    </LinkStatus>
                </Link>
                <Link href="/common/user/profile" className="px-2 wrap-anywhere hover:underline max-md:hidden">
                    <LinkStatus>{username}</LinkStatus>
                </Link>
                <button type="submit" className="rounded-md px-2 py-1 font-medium hover:bg-teal-900">
                    {__(isMasked ? 'Вернуться в свою учётную запись' : 'Выйти')}
                </button>
            </form>
        </aside>
    );
}
