import type { ReactNode } from 'react';
import AuthAsButton from '@/app/(panel)/admin/user/user/_components/AuthAsButton';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import LinkValue from '@/components/values/LinkValue';
import ListValue from '@/components/values/ListValue';
import TextValue from '@/components/values/TextValue';
import type { User } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function UserShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/user';
    const { id } = await params;
    const user = await get<User>(`${url}/${id}`, {
        'with[]': ['profile', 'company', 'roles', 'responsible_companies'],
    });

    const { profile } = user;

    return (
        <>
            <PageHeader title={user.username} backUrl={`/${url}`}>
                <SuperadminOnly>
                    {user.type !== 'admin' && <AuthAsButton url={`${url}/${id}/auth-as`} />}
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </SuperadminOnly>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="username">
                    <LinkValue value={user.username} href={`mailto:${user.username}`} />
                </ResourceField>
                <ResourceField name="phone">
                    <LinkValue value={user.phone} href={`tel:+${user.phone}`} />
                </ResourceField>
                <ResourceField name="type">
                    <EnumValue value={user.type} module="User" enumName="UserType" />
                </ResourceField>
                <ResourceField name="company_id">
                    <TextValue value={user.company?.name} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={user.created_at} />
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
                    <ListValue value={user.roles?.map((role) => role.name)} />
                </ResourceField>
                <ResourceField name="responsible_companies">
                    <ListValue value={user.responsible_companies?.map((company) => company.name)} />
                </ResourceField>
            </FormSection>
        </>
    );
}
