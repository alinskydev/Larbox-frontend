import type { ReactNode } from 'react';
import { getTranslator } from '@/lib/utils/locale';

interface Props {
    title: string;
    hint?: string;
    className?: string;
    children: ReactNode;
}

export default async function FormSection({ title, hint, className = '', children }: Props): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <section className="grid gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-xs md:p-6 lg:grid-cols-3">
            <div className="space-y-1">
                <h2 className="text-base font-semibold">{__(title)}</h2>
                {hint && <p className="text-gray-600">{__(hint)}</p>}
            </div>

            <div className={`grid items-start gap-5 sm:grid-cols-2 lg:col-span-2 ${className}`}>{children}</div>
        </section>
    );
}
