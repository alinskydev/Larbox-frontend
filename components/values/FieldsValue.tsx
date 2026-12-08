import type { ReactNode } from 'react';
import FieldLabel from '@/components/layout/FieldLabel';
import type { ValueProps } from '@/types/props';
import { dataGetText } from '@/utils/data';

interface Props extends ValueProps<object> {
    fields: string[];
}

export default function FieldsValue({ value, fields }: Props): ReactNode {
    if (!value) return null;

    return fields.map((field) => (
        <div key={field}>
            <FieldLabel name={field} />: {dataGetText(value, field) || '—'}
        </div>
    ));
}
