import type { ReactNode } from 'react';
import SpecificationInputs from '@/app/(panel)/company/product/specification/_components/SpecificationInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Specification } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getLocale, getTranslator } from '@/lib/utils/locale';

export default async function SpecificationUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();

    const url = 'company/product/specification';
    const { id } = await params;
    const specification = await get<Specification>(`${url}/${id}`, { 'with[]': ['options'] });

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={specification.name[locale] ?? ''} backUrl={`/${url}`} />

            <Form
                key={specification.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={specification}
            >
                <SpecificationInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
