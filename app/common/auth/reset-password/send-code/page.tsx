import type { ReactNode } from 'react';
import AuthForm from '@/components/form/AuthForm';
import EmailInput from '@/components/inputs/EmailInput';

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
            <EmailInput name="username" autoComplete="username" />
        </AuthForm>
    );
}
