import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import PasswordInput from '@/components/inputs/PasswordInput';
import PhoneInput from '@/components/inputs/PhoneInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';

export default function UserInputs({ type }: { type: string }): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <TextInput name="username" inputMode="email" />
                <PhoneInput name="phone" />
                <PasswordInput name="password" />
                <PasswordInput name="password_confirmation" />
            </FormSection>

            <FormSection title="Профиль">
                <TextInput name="profile.last_name" />
                <TextInput name="profile.first_name" />
                <TextInput name="profile.position" />
            </FormSection>

            <FormSection title="Доступ">
                <RecordInput
                    name="roles"
                    url="common/record/user_role"
                    urlField="value"
                    relationField="name"
                    params={{ 'filter.type': type }}
                    isMultiple
                />
                {type === 'admin' && (
                    <RecordInput
                        name="responsible_companies"
                        url="common/record/company"
                        urlField="value"
                        relationField="name"
                        isMultiple
                    />
                )}
            </FormSection>
        </>
    );
}
