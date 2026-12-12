'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import Combobox, { type ComboboxProps } from '@/components/inputs/particles/Combobox';
import { useToast } from '@/components/providers/ToastProvider';
import type { SelectOption } from '@/lib/types/option';
import { searchRecords } from '@/lib/utils/actions';
import { dataGetText, toArray } from '@/lib/utils/data';
import type { Params } from '@/lib/utils/query';

type Value = { id: number } | string | number;

interface Props extends ComboboxProps {
    url: string;
    urlField: string;
    urlFallbackField?: string;
    relation?: string;
    relationField?: string;
    params?: Params;
}

export default function RecordInput({
    url,
    urlField,
    urlFallbackField = urlField,
    relation,
    relationField = urlField,
    params = {},
    ...props
}: Props): ReactNode {
    const { name, isMultiple } = props;
    const toast = useToast();
    const input = useInput<Value | Value[]>(name);
    const relationInput = useInput<Value | Value[]>(relation ?? name);

    const records: SelectOption[] = toArray(relationInput.value)
        .filter((item) => typeof item === 'object')
        .map((item) => ({ id: item.id, name: dataGetText(item, relationField) }));

    const [selected, setSelected] = useState(records);

    useEffect(() => {
        const ids = toArray(input.value)
            .map(String)
            .filter((id) => id !== '');
        const idParam = isMultiple ? 'filter.id[]' : 'filter.id';

        if (records.length === 0 && ids.length > 0) {
            load({ [idParam]: ids })
                .then(setSelected)
                .catch((error: Error) => toast(error.message, 'error'));
        }
    }, []);

    async function load(params: Params, search?: string, page?: number): Promise<SelectOption[]> {
        const response = await searchRecords(url, urlField, params, search, page, urlFallbackField).catch(() => null);

        if (!response) throw new Error('Нет связи с сервером');
        if (!response.ok) throw new Error(response.data.message);

        return response.data;
    }

    return (
        <Combobox
            selected={selected}
            delay={300}
            load={(search, page) => load(params, search, page)}
            onChange={setSelected}
            {...props}
        />
    );
}
