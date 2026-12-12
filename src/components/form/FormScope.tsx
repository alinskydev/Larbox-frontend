'use client';

import { createContext, type ReactNode, use } from 'react';
import type { ApiError } from '@/lib/types/response';
import { dataGet } from '@/lib/utils/data';

interface Scope {
    record: object;
    errors: ApiError['errors'];
    prefix: string;
    locale: string;
    isPending: boolean;
}

interface InputState<T> {
    name: string;
    label: string;
    locale: string;
    value: T | null | undefined;
    error: string | undefined;
}

interface Props extends Partial<Scope> {
    children: ReactNode;
}

const ScopeContext = createContext<Scope>({ record: {}, errors: {}, prefix: '', locale: '', isPending: false });

export function useInput<T>(name: string): InputState<T> {
    const { record, errors, prefix, locale } = use(ScopeContext);
    const path = locale ? `${name}.${locale}` : name;
    const fullName = `${prefix}${path}`;

    return {
        name: fullName,
        label: `${prefix}${name}`.replace(/^filter\./, '').replace(/\.\d+/g, '.*'),
        locale,
        value: dataGet(record, path) as T | null | undefined,
        error: errors?.[fullName]?.[0],
    };
}

export function useIsPending(): boolean {
    return use(ScopeContext).isPending;
}

export default function FormScope({ children, ...scope }: Props): ReactNode {
    const parentScope = use(ScopeContext);

    return <ScopeContext value={{ ...parentScope, ...scope }}>{children}</ScopeContext>;
}
