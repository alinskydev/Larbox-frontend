import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import ListValue from '@/components/values/ListValue';
import TextValue from '@/components/values/TextValue';
import type { Role } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RoleShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/user/role';
    const { id } = await params;
    const role = await get<Role>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={role.name} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={role.name} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={role.created_at} />
                </ResourceField>
                <ResourceField name="description" className="col-span-full">
                    <TextValue value={role.description} />
                </ResourceField>
            </FormSection>

            <FormSection title="Права">
                <ResourceField name="routes" className="col-span-full">
                    <ListValue value={role.routes} />
                </ResourceField>
            </FormSection>
        </>
    );
}
