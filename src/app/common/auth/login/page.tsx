import type { ReactNode } from 'react';
import AuthForm from '@/app/common/auth/_components/AuthForm';
import PageHeader from '@/components/elements/PageHeader';
import TextLink from '@/components/elements/TextLink';
import SubmitButton from '@/components/form/SubmitButton';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';
import { getTranslator } from '@/lib/utils/locale';

export default async function LoginPage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageHeader title={__('Вход')} />

            <AuthForm url="common/auth/login" redirectUrl="/">
                <TextInput name="username" inputMode="email" autoComplete="username" />
                <PasswordInput name="password" autoComplete="current-password" />
                <SubmitButton>{__('Войти')}</SubmitButton>
            </AuthForm>

            <TextLink href="/common/auth/reset-password/send-code">{__('Забыли пароль?')}</TextLink>
        </>
    );
}
