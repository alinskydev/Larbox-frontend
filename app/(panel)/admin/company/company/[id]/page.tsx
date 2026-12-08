import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import CheckboxInput from '@/components/inputs/CheckboxInput';
import ImageInput from '@/components/inputs/ImageInput';
import PasswordInput from '@/components/inputs/PasswordInput';
import PhoneInput from '@/components/inputs/PhoneInput';
import RecordInput from '@/components/inputs/RecordInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';
import Button from '@/components/layout/Button';
import Can from '@/components/layout/Can';
import PageHeader from '@/components/layout/PageHeader';
import SuperadminOnly from '@/components/layout/SuperadminOnly';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';

const url = 'admin/company/company';
const relations = ['parent', 'subscription', 'director.roles'];

export default async function CompanyFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();
    const company = id === 'create' ? null : await get<Company>(`${url}/${id}`, { 'with[]': relations });

    return (
        <>
            <PageHeader title={company?.name ?? __('Новая компания')} backUrl={`/${url}`}>
                {company && (
                    <>
                        <SuperadminOnly>
                            <Button href={`/${url}/${id}/update-credential`}>{__('Доступ к Store')}</Button>
                        </SuperadminOnly>
                        <Can permission={`${url}/reset-daily-limit`}>
                            <ResourceAction method="PATCH" url={`${url}/${id}/reset-daily-limit`}>
                                {__('Сбросить дневной лимит')}
                            </ResourceAction>
                        </Can>
                    </>
                )}
            </PageHeader>

            <ResourceForm url={url} record={company}>
                <FormSection title="Основное">
                    <TextInput name="name" />
                    <TextInput name="address" />
                    <RecordInput
                        name="subscription_id"
                        url="admin/company/subscription"
                        urlField="name"
                        relation="subscription"
                    />
                    <RecordInput
                        name="parent_id"
                        url="common/record/company"
                        urlField="value"
                        relation="parent"
                        relationField="name"
                        params={{ 'filter.is_root': '1' }}
                        isDisabled={company !== null}
                    />
                    <ImageInput name="logo" />
                </FormSection>

                <FormSection title="Директор">
                    <TextInput name="director.username" inputMode="email" />
                    <PhoneInput name="director.phone" />
                    <PasswordInput name="director.password" />
                    <PasswordInput name="director.password_confirmation" />
                    <RecordInput
                        name="director.roles"
                        url="common/record/user_role"
                        urlField="value"
                        relationField="name"
                        params={{ 'filter.type': 'company_director' }}
                        isMultiple
                    />
                </FormSection>

                <FormSection
                    title="Чаты Telegram"
                    hint="Текущие чаты не показываются. Новый список заменит их целиком."
                >
                    <RowsInput name="credential.telegram_chats">
                        <TextInput name="name" />
                        <TextInput name="chat_id" type="number" />
                    </RowsInput>
                </FormSection>

                <CheckboxInput name="is_confirmed" />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </ResourceForm>
        </>
    );
}
