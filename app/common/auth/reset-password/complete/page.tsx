import type { ReactNode } from 'react';
import AuthForm from '@/components/form/AuthForm';
import EmailInput from '@/components/inputs/EmailInput';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';

export default function ResetPasswordCompletePage(): ReactNode {
    return (
        <AuthForm
            title="Новый пароль"
            url="common/auth/reset-password/complete"
            redirectUrl="/"
            submitLabel="Изменить пароль"
            links={{
                '/common/auth/reset-password/send-code': 'Отправить код ещё раз',
                '/common/auth/login': 'Вернуться ко входу',
            }}
        >
            <EmailInput name="username" autoComplete="username" />
            <TextInput name="code" />
            <PasswordInput name="password" />
            <PasswordInput name="password_confirmation" />
        </AuthForm>
    );
}
