import type { ReactNode } from 'react';
import AuthForm from '@/app/common/auth/_components/AuthForm';
import PageHeader from '@/components/elements/PageHeader';
import TextLink from '@/components/elements/TextLink';
import SubmitButton from '@/components/form/SubmitButton';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';
import { getTranslator } from '@/lib/utils/locale';

export default async function ResetPasswordCompletePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <>
            <PageHeader title={__('Новый пароль')} />

            <AuthForm url="common/auth/reset-password/complete" redirectUrl="/">
                <TextInput name="username" inputMode="email" autoComplete="username" />
                <TextInput name="code" autoComplete="one-time-code" autoCapitalize="off" />
                <PasswordInput name="password" />
                <PasswordInput name="password_confirmation" />
                <SubmitButton>{__('Изменить пароль')}</SubmitButton>
            </AuthForm>

            <TextLink href="/common/auth/reset-password/send-code">{__('Отправить код ещё раз')}</TextLink>
            <TextLink href="/common/auth/login">{__('Вернуться ко входу')}</TextLink>
        </>
    );
}
