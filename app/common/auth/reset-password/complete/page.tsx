import type { ReactNode } from 'react';
import AuthForm from '@/app/common/auth/AuthForm';
import SubmitButton from '@/components/form/SubmitButton';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';
import PageTitle from '@/components/layout/PageTitle';
import TextLink from '@/components/layout/TextLink';
import { getTranslator } from '@/utils/locale';

export default async function ResetPasswordCompletePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageTitle>{__('Новый пароль')}</PageTitle>

            <AuthForm url="common/auth/reset-password/complete" redirectUrl="/">
                <TextInput name="username" inputMode="email" autoComplete="username" />
                <TextInput name="code" />
                <PasswordInput name="password" />
                <PasswordInput name="password_confirmation" />
                <SubmitButton>{__('Изменить пароль')}</SubmitButton>
            </AuthForm>

            <TextLink href="/common/auth/reset-password/send-code">{__('Отправить код ещё раз')}</TextLink>
            <TextLink href="/common/auth/login">{__('Вернуться ко входу')}</TextLink>
        </>
    );
}
