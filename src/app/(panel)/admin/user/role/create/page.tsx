import type { ReactNode } from 'react';
import RoleInputs from '@/app/(panel)/admin/user/role/_components/RoleInputs';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { RouteTree } from '@/lib/models/user';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RoleCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/role';
    const routes = await get<RouteTree>(`${url}/available-routes`);

    return (
        <>
            <PageHeader title={__('Новая роль')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <RoleInputs routes={routes} hasType />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
