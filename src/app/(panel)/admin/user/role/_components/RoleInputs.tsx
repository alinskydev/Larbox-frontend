import type { ReactNode } from 'react';
import RoleRoutesInput from '@/app/(panel)/admin/user/role/_components/RoleRoutesInput';
import FormSection from '@/components/form/FormSection';
import CheckboxInput from '@/components/inputs/CheckboxInput';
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
                <TextareaInput name="description" className="col-span-full" />
            </FormSection>

            <FormSection title="Права">
                <RoleRoutesInput routes={routes} hasType={hasType} />
            </FormSection>

            <CheckboxInput name="is_confirmed" />
        </>
    );
}
