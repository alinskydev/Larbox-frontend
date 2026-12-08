import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import CheckboxInput from '@/components/inputs/CheckboxInput';
import EmailInput from '@/components/inputs/EmailInput';
import ImageInput from '@/components/inputs/ImageInput';
import NumberInput from '@/components/inputs/NumberInput';
import PasswordInput from '@/components/inputs/PasswordInput';
import PhoneInput from '@/components/inputs/PhoneInput';
import RecordInput from '@/components/inputs/RecordInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';
import Button from '@/components/layout/Button';
import Can from '@/components/layout/Can';
import SuperadminOnly from '@/components/layout/SuperadminOnly';
import ResourceAction from '@/components/resource/ResourceAction';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';
import { getTranslator } from '@/utils/locale';

const url = 'admin/company/company';

export default async function CompanyFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();

    return (
        <ResourceForm<Company>
            id={id}
            url={url}
            titleField="name"
            createTitle="Новая компания"
            relations={['parent', 'subscription', 'director.roles']}
            actions={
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
            }
        >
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
                    isDisabled={id !== 'create'}
                />
                <ImageInput name="logo" />
            </FormSection>

            <FormSection title="Директор">
                <EmailInput name="director.username" />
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

            <FormSection title="Чаты Telegram" hint="Текущие чаты не показываются. Новый список заменит их целиком.">
                <RowsInput name="credential.telegram_chats">
                    <TextInput name="name" />
                    <NumberInput name="chat_id" />
                </RowsInput>
            </FormSection>

            <CheckboxInput name="is_confirmed" />
        </ResourceForm>
    );
}
