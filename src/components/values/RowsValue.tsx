import type { ReactNode } from 'react';
import FieldLabel from '@/components/elements/FieldLabel';
import type { TableProps } from '@/components/resource/ResourceTable';
import type { ValueProps } from '@/lib/types/props';

interface Props<T> extends ValueProps<T[]> {
    columns: TableProps<T>['columns'];
}

export default function RowsValue<T>({ value, columns }: Props<T>): ReactNode {
    if (!value?.length) return null;

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600">
                    <tr>
                        <th className="w-10 px-3 py-2 font-medium">№</th>
                        {Object.keys(columns).map((name) => (
                            <th key={name} className="px-3 py-2 font-medium text-nowrap">
                                <FieldLabel name={name} />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {value.map((row, index) => (
                        <tr key={index} className="border-t border-gray-200">
                            <td className="px-3 py-2 text-gray-600">{index + 1}</td>
                            {Object.entries(columns).map(([name, cell]) => (
                                <td key={name} className="px-3 py-2 empty:before:content-['—']">
                                    {cell(row)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
