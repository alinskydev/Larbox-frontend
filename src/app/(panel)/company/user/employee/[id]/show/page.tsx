import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import LinkValue from '@/components/values/LinkValue';
import ListValue from '@/components/values/ListValue';
import TextValue from '@/components/values/TextValue';
import type { User } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function EmployeeShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/user/employee';
    const { id } = await params;
    const employee = await get<User>(`${url}/${id}`, { 'with[]': ['profile', 'company', 'roles'] });

    const { profile } = employee;

    return (
        <>
            <PageHeader title={employee.username} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="username">
                    <LinkValue value={employee.username} href={`mailto:${employee.username}`} />
                </ResourceField>
                <ResourceField name="phone">
                    <LinkValue value={employee.phone} href={`tel:+${employee.phone}`} />
                </ResourceField>
                <ResourceField name="company_id">
                    <TextValue value={employee.company?.name} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={employee.created_at} />
                </ResourceField>
            </FormSection>

            <FormSection title="Профиль">
                <ResourceField name="profile.last_name">
                    <TextValue value={profile?.last_name} />
                </ResourceField>
                <ResourceField name="profile.first_name">
                    <TextValue value={profile?.first_name} />
                </ResourceField>
                <ResourceField name="profile.position">
                    <TextValue value={profile?.position} />
                </ResourceField>
            </FormSection>

            <FormSection title="Доступ">
                <ResourceField name="roles">
                    <ListValue value={employee.roles?.map((role) => role.name)} />
                </ResourceField>
            </FormSection>
        </>
    );
}
