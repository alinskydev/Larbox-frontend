import type { ReactNode } from 'react';
import ProfileForm from '@/app/(panel)/common/user/profile/_components/ProfileForm';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import PasswordInput from '@/components/inputs/PasswordInput';
import PhoneInput from '@/components/inputs/PhoneInput';
import TextInput from '@/components/inputs/TextInput';
import type { CurrentUser } from '@/lib/models/user';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function ProfileIndexPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'common/user/profile';
    const user = await get<CurrentUser>(url);

    return (
        <>
            <PageHeader title={__('Профиль')} />

            <ProfileForm key={user.updated_at} url={url} record={user}>
                <FormSection title="Основное">
                    <TextInput name="username" disabled />
                    <PhoneInput name="phone" />
                    <TextInput name="profile.last_name" />
                    <TextInput name="profile.first_name" />
                    <TextInput name="profile.position" />
                </FormSection>

                <FormSection title="Изменить пароль">
                    <PasswordInput name="password" />
                    <PasswordInput name="password_confirmation" />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </ProfileForm>
        </>
    );
}
