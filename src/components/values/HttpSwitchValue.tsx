'use client';

import type { ReactNode } from 'react';
import { switchClass } from '@/components/inputs/SwitchInput';
import type { ValueProps } from '@/lib/types/props';
import { useHttpValue } from '@/lib/utils/useHttpValue';

interface Props extends ValueProps<boolean | number> {
    url: string;
    isDisabled?: boolean;
}

export default function HttpSwitchValue({ value, url, isDisabled = false }: Props): ReactNode {
    const current = useHttpValue(url, value ? '1' : '0');

    return (
        <input
            type="checkbox"
            checked={current.value === '1'}
            disabled={isDisabled || current.isPending}
            className={switchClass}
            onChange={(event) => current.change(event.target.checked ? '1' : '0')}
        />
    );
}
