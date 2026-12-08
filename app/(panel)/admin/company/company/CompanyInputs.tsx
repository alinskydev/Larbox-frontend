import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import CheckboxInput from '@/components/inputs/CheckboxInput';
import ImageInput from '@/components/inputs/ImageInput';
import PasswordInput from '@/components/inputs/PasswordInput';
import PhoneInput from '@/components/inputs/PhoneInput';
import RecordInput from '@/components/inputs/RecordInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';

export default function CompanyInputs({ isParentDisabled = false }: { isParentDisabled?: boolean }): ReactNode {
    return (
        <>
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
                    isDisabled={isParentDisabled}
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

            <FormSection title="Чаты Telegram" hint="Текущие чаты не показываются. Новый список заменит их целиком.">
                <RowsInput name="credential.telegram_chats">
                    <TextInput name="name" />
                    <TextInput name="chat_id" type="number" />
                </RowsInput>
            </FormSection>

            <CheckboxInput name="is_confirmed" />
        </>
    );
}
