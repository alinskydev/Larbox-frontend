import type { ReactNode } from 'react';
import FormScope from '@/components/form/FormScope';
import { languages } from '@/config/app';

export default function LocalizedInput({ children }: { children: ReactNode }): ReactNode {
    return Object.keys(languages).map((code) => (
        <FormScope key={code} locale={code}>
            {children}
        </FormScope>
    ));
}
