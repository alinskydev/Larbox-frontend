import type { ReactNode } from 'react';
import AuthForm from '@/components/form/AuthForm';
import SubmitButton from '@/components/form/SubmitButton';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';
import PageTitle from '@/components/layout/PageTitle';
import TextLink from '@/components/layout/TextLink';
import { getTranslator } from '@/utils/locale';

export default async function LoginPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageTitle>{__('Вход')}</PageTitle>

            <AuthForm url="common/auth/login" redirectUrl="/">
                <TextInput name="username" inputMode="email" autoComplete="username" />
                <PasswordInput name="password" autoComplete="current-password" />
                <SubmitButton>{__('Войти')}</SubmitButton>
            </AuthForm>

            <TextLink href="/common/auth/reset-password/send-code">{__('Забыли пароль?')}</TextLink>
        </>
    );
}
