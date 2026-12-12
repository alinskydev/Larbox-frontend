'use client';

import { type ReactNode, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import Combobox, { type ComboboxProps } from '@/components/inputs/particles/Combobox';
import type { OptionsInputProps } from '@/components/inputs/SelectInput';
import { useLocale } from '@/components/providers/LocaleProvider';
import type { SelectOption } from '@/lib/types/option';
import { toArray } from '@/lib/utils/data';

type Props = OptionsInputProps & ComboboxProps;

export default function SearchSelectInput({ options, ...props }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string | number | (string | number)[]>(props.name);

    const ids = toArray(input.value).map(String);
    const allOptions: SelectOption[] = Object.entries(options).map(([id, text]) => ({ id, name: __(text) }));

    const [selected, setSelected] = useState(allOptions.filter(({ id }) => ids.includes(String(id))));

    async function load(search: string, page: number): Promise<SelectOption[]> {
        if (page > 1) return [];

        return allOptions.filter(({ name }) => name.toLowerCase().includes(search.toLowerCase()));
    }

    return <Combobox selected={selected} load={load} onChange={setSelected} {...props} />;
}
