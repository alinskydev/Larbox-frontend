'use client';

import type { FocusEvent, KeyboardEvent, ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useUser } from '@/components/providers/UserProvider';
import type { Brand } from '@/lib/models/product';
import { useHttpValue } from '@/lib/utils/useHttpValue';

interface Props {
    url: string;
    brand: Pick<Brand, 'id' | 'name' | 'is_deleted'>;
}

export default function BrandNameValue({ url, brand }: Props): ReactNode {
    const { __ } = useLocale();
    const { can } = useUser();
    const current = useHttpValue(`${url}/${brand.id}/set-name`, encodeURIComponent(brand.name));

    const savedName = decodeURIComponent(current.value);

    function save({ target }: FocusEvent<HTMLInputElement>): void {
        const name = target.value.trim();

        if (!name || name === savedName) {
            target.value = savedName;
            return;
        }

        current.change(encodeURIComponent(name));
    }

    function press(event: KeyboardEvent<HTMLInputElement>): void {
        if (event.key === 'Enter') event.currentTarget.blur();
    }

    if (brand.is_deleted || !can(`${url}/set-name`)) return brand.name;

    return (
        <input
            key={current.value}
            defaultValue={savedName}
            aria-label={__('name')}
            disabled={current.isPending}
            className="min-w-40"
            onBlur={save}
            onKeyDown={press}
        />
    );
}
