import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import CheckboxInput from '@/components/inputs/CheckboxInput';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RoutesInput from '@/components/inputs/RoutesInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';
import type { RouteTree } from '@/lib/models/user';

interface Props {
    routes: RouteTree;
    hasType?: boolean;
}

export default function RoleInputs({ routes, hasType = false }: Props): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <TextInput name="name" />
                {hasType && (
                    <EnumSelectInput
                        module="User"
                        enumName="UserType"
                        name="type"
                        values={['admin', 'company_director']}
                    />
                )}
                <TextareaInput name="description" className="col-span-full" />
            </FormSection>

            <FormSection title="Права">
                <RoutesInput name="routes" routes={routes} className="col-span-full" />
            </FormSection>

            <CheckboxInput name="is_confirmed" />
        </>
    );
}
