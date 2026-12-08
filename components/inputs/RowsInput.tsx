'use client';

import { type ReactNode, useState } from 'react';
import FormScope, { useInput } from '@/components/form/FormScope';
import Button from '@/components/layout/Button';
import { useLocale } from '@/components/layout/LocaleProvider';
import { toArray } from '@/utils/data';

interface Props {
    name: string;
    children: ReactNode;
}

export default function RowsInput({ name, children }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<object[]>(name);
    const [rows, setRows] = useState(toArray(input.value).map((record, key) => ({ key, record })));

    function add(): void {
        setRows([...rows, { key: Date.now(), record: {} }]);
    }

    function remove(key: number): void {
        setRows(rows.filter((row) => row.key !== key));
    }

    function moveUp(index: number): void {
        setRows(rows.toSpliced(index - 1, 2, ...rows.slice(index - 1, index + 1).reverse()));
    }

    return (
        <div id={input.name} className="col-span-full space-y-4">
            {rows.map(({ key, record }, index) => (
                <div key={key} className="flex flex-wrap items-end gap-2">
                    <div className="grid min-w-48 flex-1 gap-4 sm:grid-cols-2">
                        <FormScope record={record} prefix={`${input.name}.${index}.`} locale="">
                            {children}
                        </FormScope>
                    </div>

                    <div className="flex gap-2">
                        <Button type="button" title={__('Выше')} disabled={index === 0} onClick={() => moveUp(index)}>
                            ↑
                        </Button>
                        <Button
                            type="button"
                            title={__('Ниже')}
                            disabled={index === rows.length - 1}
                            onClick={() => moveUp(index + 1)}
                        >
                            ↓
                        </Button>
                        <Button type="button" onClick={() => remove(key)}>
                            {__('Убрать')}
                        </Button>
                    </div>
                </div>
            ))}

            <Button type="button" onClick={add}>
                {__('Добавить')}
            </Button>

            {input.error && <p className="text-red-700">{input.error}</p>}
        </div>
    );
}
