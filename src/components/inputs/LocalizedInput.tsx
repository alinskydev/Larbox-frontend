import type { ReactNode } from 'react';
import FormScope from '@/components/form/FormScope';
import { languages } from '@/lib/config/app';

interface Props {
    className?: string;
    children: ReactNode;
}

export default function LocalizedInput({ className = '', children }: Props): ReactNode {
    return (
        <div className={`col-span-full grid gap-5 ${className}`}>
            {Object.keys(languages).map((code) => (
                <FormScope key={code} locale={code}>
                    {children}
                </FormScope>
            ))}
        </div>
    );
}
