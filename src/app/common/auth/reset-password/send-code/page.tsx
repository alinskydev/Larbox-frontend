import type { ReactNode } from 'react';
import AuthForm from '@/app/common/auth/_components/AuthForm';
import PageHeader from '@/components/elements/PageHeader';
import TextLink from '@/components/elements/TextLink';
import SubmitButton from '@/components/form/SubmitButton';
import TextInput from '@/components/inputs/TextInput';
import { getTranslator } from '@/lib/utils/locale';

export default async function ResetPasswordSendCodePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageHeader title={__('Восстановление пароля')} />

            <AuthForm
                url="common/auth/reset-password/send-code"
                redirectUrl="/common/auth/reset-password/complete"
                successText="Если такой пользователь есть, код отправлен на почту"
            >
                <TextInput name="username" inputMode="email" autoComplete="username" />
                <SubmitButton>{__('Отправить код')}</SubmitButton>
            </AuthForm>

            <TextLink href="/common/auth/reset-password/complete">{__('У меня уже есть код')}</TextLink>
            <TextLink href="/common/auth/login">{__('Вернуться ко входу')}</TextLink>
        </>
    );
}
