import Form from 'next/form';
import type { ReactNode } from 'react';
import FormScope from '@/components/form/FormScope';
import { type Params, toQuery } from '@/lib/utils/query';

interface Props {
    params: Params;
    children: ReactNode;
}

export default function ResourceFilters({ params, children }: Props): ReactNode {
    const values = Object.entries(params).map(([name, value]) => [name.replace(/\[\]$/, ''), value]);

    return (
        <Form
            key={toQuery(params)}
            action=""
            className="flex flex-wrap items-end gap-3 [&>div]:min-w-48 [&>div]:flex-1"
        >
            <FormScope record={Object.fromEntries(values)}>{children}</FormScope>
        </Form>
    );
}
