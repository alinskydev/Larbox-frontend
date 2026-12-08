'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import Combobox, { type ComboboxProps } from '@/components/inputs/particles/Combobox';
import type { Option } from '@/types/option';
import { searchRecords } from '@/utils/actions';
import { dataGetText, toArray } from '@/utils/data';
import type { Params } from '@/utils/query';

type Value = { id: number } | string | number;

interface Props extends ComboboxProps {
    url: string;
    urlField: string;
    relation?: string;
    relationField?: string;
    params?: Params;
}

export default function RecordInput({
    url,
    urlField,
    relation,
    relationField = urlField,
    params = {},
    ...props
}: Props): ReactNode {
    const { name, isMultiple } = props;
    const input = useInput<Value | Value[]>(name);
    const relationInput = useInput<Value | Value[]>(relation ?? name);

    const records: Option[] = toArray(relationInput.value)
        .filter((item) => typeof item === 'object')
        .map((item) => ({ id: item.id, name: dataGetText(item, relationField) }));

    const [selected, setSelected] = useState(records);

    useEffect(() => {
        const ids = toArray(input.value).map(String);
        const idParam = isMultiple ? 'filter.id[]' : 'filter.id';

        if (records.length === 0 && ids.length > 0) {
            searchRecords(url, urlField, { [idParam]: ids }).then(setSelected);
        }
    }, []);

    return (
        <Combobox
            selected={selected}
            delay={300}
            load={(search, page) => searchRecords(url, urlField, params, search, page)}
            onChange={setSelected}
            {...props}
        />
    );
}
