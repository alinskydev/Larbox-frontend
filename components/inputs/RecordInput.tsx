'use client';

import { type ChangeEvent, type ReactNode, useEffect, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import Chip from '@/components/inputs/Chip';
import InputWrapper, { type InputProps } from '@/components/inputs/InputWrapper';
import { useLocale } from '@/components/layout/LocaleProvider';
import { type RecordOption, searchRecords } from '@/utils/actions/records';
import { dataGetText, toArray } from '@/utils/data';
import type { Params } from '@/utils/query';

interface Props extends InputProps {
    url: string;
    urlField: string;
    relation?: string;
    relationField?: string;
    params?: Params;
    isMultiple?: boolean;
    isDisabled?: boolean;
}

type Value = { id: number } | string | number;

export default function RecordInput({
    name,
    label,
    url,
    urlField,
    relation = name,
    relationField = urlField,
    params = {},
    isMultiple = false,
    isDisabled = false,
}: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<Value | Value[]>(name);
    const relationInput = useInput<Value | Value[]>(relation);

    const inputName = isMultiple ? `${input.name}[]` : input.name;
    const records: RecordOption[] = toArray(relationInput.value)
        .filter((item) => typeof item === 'object')
        .map((item) => ({ id: item.id, name: dataGetText(item, relationField) }));

    const [selected, setSelected] = useState(records);
    const [options, setOptions] = useState<RecordOption[]>([]);

    useEffect(() => {
        const ids = toArray(input.value).map(String);
        const idParam = isMultiple ? 'filter.id[]' : 'filter.id';

        if (records.length === 0 && ids.length > 0) {
            searchRecords(url, urlField, { [idParam]: ids }).then(setSelected);
        }
    }, []);

    async function search(text: string): Promise<void> {
        const found = await searchRecords(url, urlField, params, text);
        setOptions(found.filter(({ id }) => !selected.some((item) => item.id === id)));
    }

    function change({ target }: ChangeEvent<HTMLInputElement>): void {
        const option = options.find(({ id, name }) => target.value === `${name} #${id}`);

        if (!option) {
            search(target.value);
            return;
        }

        setSelected(isMultiple ? [...selected, option] : [option]);
        setOptions([]);
        target.value = '';
    }

    function remove(id: number): void {
        setSelected(selected.filter((item) => item.id !== id));
    }

    return (
        <InputWrapper name={name} label={label}>
            <input
                id={input.name}
                list={`${input.name}_options`}
                placeholder={__('Начните вводить название')}
                disabled={isDisabled}
                onFocus={() => search('')}
                onChange={change}
            />

            <datalist id={`${input.name}_options`}>
                {options.map(({ id, name }) => (
                    <option key={id} value={`${name} #${id}`} />
                ))}
            </datalist>

            <div className="flex w-full flex-wrap gap-1.5 empty:hidden">
                {selected.map(({ id, name }) => (
                    <Chip
                        key={id}
                        name={inputName}
                        value={id}
                        text={name}
                        isDisabled={isDisabled}
                        onRemove={() => remove(id)}
                    />
                ))}
            </div>
        </InputWrapper>
    );
}
