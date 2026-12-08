import type { ReactNode } from 'react';
import AuthForm from '@/components/form/AuthForm';
import EmailInput from '@/components/inputs/EmailInput';
import PasswordInput from '@/components/inputs/PasswordInput';

export default function LoginPage(): ReactNode {
    return (
        <AuthForm
            title="Вход"
            url="common/auth/login"
            redirectUrl="/"
            submitLabel="Войти"
            links={{
                '/common/auth/reset-password/send-code': 'Забыли пароль?',
            }}
        >
            <EmailInput name="username" autoComplete="username" />
            <PasswordInput name="password" autoComplete="current-password" />
        </AuthForm>
    );
}
