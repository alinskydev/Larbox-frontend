'use client';

import { type ReactNode, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RoutesInput from '@/components/inputs/RoutesInput';
import type { RouteTree } from '@/lib/models/user';

interface Props {
    routes: RouteTree;
    hasType: boolean;
}

const areas: Record<string, string> = { admin: 'admin', company_director: 'company' };

export default function RoleRoutesInput({ routes, hasType }: Props): ReactNode {
    const input = useInput<string>('type');
    const [type, setType] = useState(input.value ?? '');

    const typeRoutes = Object.fromEntries(Object.entries(routes).filter(([area]) => area === areas[type]));

    return (
        <>
            {hasType && (
                <EnumSelectInput
                    module="User"
                    enumName="UserType"
                    name="type"
                    values={Object.keys(areas)}
                    onChange={(event) => setType(event.target.value)}
                />
            )}
            <RoutesInput key={type} name="routes" routes={typeRoutes} className="col-span-full" />
        </>
    );
}
