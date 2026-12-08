import type { ReactNode } from 'react';
import FieldLabel from '@/components/layout/FieldLabel';
import type { Model } from '@/models/base';
import { getTranslator } from '@/utils/locale';

export interface TableProps<T> {
    columns: Record<string, (record: T) => ReactNode>;
    actions?: (record: T) => ReactNode;
}

interface Props<T> extends TableProps<T> {
    records: T[];
}

const deletedClass = 'text-gray-500 line-through';

export default async function ResourceTable<T extends Model>({
    records,
    columns,
    actions,
}: Props<T>): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-xs">
            <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600">
                    <tr>
                        {Object.keys(columns).map((name) => (
                            <th key={name} className="px-4 py-3 font-medium text-nowrap">
                                <FieldLabel name={name} />
                            </th>
                        ))}
                        <th />
                    </tr>
                </thead>
                <tbody>
                    {records.map((record) => (
                        <tr
                            key={record.id}
                            className={`border-t border-gray-200 hover:bg-gray-50 ${record.is_deleted ? deletedClass : ''}`}
                        >
                            {Object.entries(columns).map(([name, cell]) => (
                                <td key={name} className="min-w-28 px-4 py-3 empty:before:content-['—']">
                                    {cell(record)}
                                </td>
                            ))}
                            <td className="px-2 text-right text-nowrap">{actions?.(record)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {records.length === 0 && <p className="p-12 text-center text-gray-600">{__('Ничего не найдено')}</p>}
        </div>
    );
}
