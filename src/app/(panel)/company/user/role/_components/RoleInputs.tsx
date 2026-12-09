import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import CheckboxInput from '@/components/inputs/CheckboxInput';
import RoutesInput from '@/components/inputs/RoutesInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';
import type { RouteTree } from '@/lib/models/user';

export default function RoleInputs({ routes }: { routes: RouteTree }): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <TextInput name="name" />
                <TextareaInput name="description" className="col-span-full" />
            </FormSection>

            <FormSection title="Права">
                <RoutesInput name="routes" routes={routes} className="col-span-full" />
            </FormSection>

            <CheckboxInput name="is_confirmed" />
        </>
    );
}
