import type { ReactNode } from 'react';
import EmployeeInputs from '@/app/(panel)/company/user/employee/_components/EmployeeInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { User } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function EmployeeUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/user/employee';
    const { id } = await params;
    const employee = await get<User>(`${url}/${id}`, { 'with[]': ['profile', 'roles'] });

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={employee.username} backUrl={`/${url}`} />

            <Form
                key={employee.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={employee}
            >
                <EmployeeInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
