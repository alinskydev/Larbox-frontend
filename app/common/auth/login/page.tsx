import type { ReactNode } from 'react';
import AuthForm from '@/components/form/AuthForm';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';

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
            <TextInput name="username" inputMode="email" autoComplete="username" />
            <PasswordInput name="password" autoComplete="current-password" />
        </AuthForm>
    );
}
