import type { ReactNode } from 'react';
import CompanyInputs from '@/app/(panel)/admin/company/company/_components/CompanyInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Company } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CompanyUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/company';
    const { id } = await params;
    const company = await get<Company>(`${url}/${id}`, {
        'with[]': ['parent', 'subscription', 'credential', 'director.roles'],
    });

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={company.name} backUrl={`/${url}`} />

            <Form
                key={company.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={company}
            >
                <CompanyInputs isParentDisabled />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
