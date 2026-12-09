import type { ReactNode } from 'react';
import UserInputs from '@/app/(panel)/admin/user/user/_components/UserInputs';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function UserCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/user';

    return (
        <>
            <PageHeader title={__('Новый пользователь')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <UserInputs type="admin" />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
