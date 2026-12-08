'use client';

import { type ReactNode, useState } from 'react';
import Button from '@/components/elements/Button';
import PasswordInput from '@/components/inputs/PasswordInput';
import { useLocale } from '@/components/providers/LocaleProvider';

interface Props {
    name: string;
    hasPassword?: boolean;
}

export default function NewPasswordInput({ name, hasPassword = false }: Props): ReactNode {
    const { __ } = useLocale();
    const [isKept, setIsKept] = useState(hasPassword);

    if (!isKept) return <PasswordInput name={name} data-skip-empty={undefined} />;

    return (
        <div className="flex items-end gap-2">
            <PasswordInput name={name} placeholder="••••••••" className="flex-1" />
            <Button type="button" onClick={() => setIsKept(false)}>
                {__('Убрать')}
            </Button>
        </div>
    );
}
