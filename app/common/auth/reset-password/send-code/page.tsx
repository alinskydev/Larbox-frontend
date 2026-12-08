import type { ReactNode } from 'react';
import AuthForm from '@/components/form/AuthForm';
import TextInput from '@/components/inputs/TextInput';

export default function ResetPasswordSendCodePage(): ReactNode {
    return (
        <AuthForm
            title="Восстановление пароля"
            url="common/auth/reset-password/send-code"
            redirectUrl="/common/auth/reset-password/complete"
            successText="Если такой пользователь есть, код отправлен на почту"
            submitLabel="Отправить код"
            links={{
                '/common/auth/reset-password/complete': 'У меня уже есть код',
                '/common/auth/login': 'Вернуться ко входу',
            }}
        >
            <TextInput name="username" inputMode="email" autoComplete="username" />
        </AuthForm>
    );
}
