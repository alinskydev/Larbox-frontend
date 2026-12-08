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

    return (
        <div className="col-span-full space-y-4">
            {rows.map(({ key, record }, index) => (
                <div key={key} className="flex items-end gap-4">
                    <div className="grid flex-1 gap-4 sm:grid-cols-2">
                        <FormScope record={record} prefix={`${input.name}.${index}.`}>
                            {children}
                        </FormScope>
                    </div>

                    <Button type="button" onClick={() => remove(key)}>
                        {__('Убрать')}
                    </Button>
                </div>
            ))}

            <Button type="button" onClick={add}>
                {__('Добавить')}
            </Button>
        </div>
    );
}
