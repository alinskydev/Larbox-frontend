'use client';

import { createContext, type ReactNode, use } from 'react';
import type { ApiError } from '@/types/response';
import { dataGet } from '@/utils/data';

interface Scope {
    record: object;
    errors: ApiError['errors'];
    prefix: string;
}

interface InputState<T> {
    name: string;
    label: string;
    value: T | null | undefined;
    error: string | undefined;
}

interface Props extends Partial<Scope> {
    children: ReactNode;
}

const ScopeContext = createContext<Scope>({ record: {}, errors: {}, prefix: '' });

export function useInput<T>(name: string): InputState<T> {
    const { record, errors, prefix } = use(ScopeContext);
    const fullName = `${prefix}${name}`;

    return {
        name: fullName,
        label: fullName.replace(/^filter\./, '').replace(/\.\d+/g, '.*'),
        value: dataGet(record, name) as T | null | undefined,
        error: errors?.[fullName]?.[0],
    };
}

export default function FormScope({ children, ...scope }: Props): ReactNode {
    const parentScope = use(ScopeContext);

    return <ScopeContext value={{ ...parentScope, ...scope }}>{children}</ScopeContext>;
}
