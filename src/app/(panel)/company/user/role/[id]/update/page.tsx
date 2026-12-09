import type { ReactNode } from 'react';
import RoleInputs from '@/app/(panel)/company/user/role/_components/RoleInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Role, RouteTree } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RoleUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/user/role';
    const { id } = await params;
    const [role, routes] = await Promise.all([get<Role>(`${url}/${id}`), get<RouteTree>(`${url}/available-routes`)]);

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={role.name} backUrl={`/${url}`} />

            <Form
                key={role.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={role}
            >
                <RoleInputs routes={routes} />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
