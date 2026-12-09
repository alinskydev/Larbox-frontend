import type { ReactNode } from 'react';
import LocaleSwitcher from '@/components/layout/LocaleSwitcher';
import Logo from '@/components/layout/Logo';

export default function AuthLayout({ children }: { children: ReactNode }): ReactNode {
    return (
        <div className="min-h-screen bg-teal-950 px-4 py-6 sm:pt-32">
            <div className="mx-auto max-w-sm space-y-6">
                <header className="flex items-center justify-between text-teal-100">
                    <Logo />
                    <LocaleSwitcher />
                </header>

                <main className="space-y-5 rounded-2xl bg-white p-6 sm:p-8">{children}</main>
            </div>
        </div>
    );
}
