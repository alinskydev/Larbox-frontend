import type { ReactNode } from 'react';
import CompanyInputs from '@/app/(panel)/admin/company/company/_components/CompanyInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function CompanyCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/company';

    return (
        <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Новая компания')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <CompanyInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
