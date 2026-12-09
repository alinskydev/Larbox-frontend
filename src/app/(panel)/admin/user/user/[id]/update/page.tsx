import type { ReactNode } from 'react';
import UserInputs from '@/app/(panel)/admin/user/user/_components/UserInputs';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { User } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function UserUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/user';
    const { id } = await params;
    const user = await get<User>(`${url}/${id}`, { 'with[]': ['profile', 'roles', 'responsible_companies'] });

    return (
        <>
            <PageHeader title={user.username} backUrl={`/${url}`} />

            <Form
                key={user.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={user}
            >
                <UserInputs type={user.type} />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
