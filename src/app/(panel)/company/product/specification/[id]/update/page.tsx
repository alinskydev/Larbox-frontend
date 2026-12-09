import type { ReactNode } from 'react';
import SpecificationInputs from '@/app/(panel)/company/product/specification/_components/SpecificationInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Option, Specification } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getLocale, getTranslator } from '@/lib/utils/locale';

export default async function SpecificationUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();

    const url = 'company/product/specification';
    const { id } = await params;
    const [specification, options] = await Promise.all([
        get<Specification>(`${url}/${id}`),
        get<Paginated<Option>>('company/product/option', {
            'filter.specification_id': id,
            'sort[]': ['id'],
            'page_size': '20',
        }),
    ]);

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={specification.name[locale] ?? ''} backUrl={`/${url}`} />

            <Form
                key={specification.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={{ ...specification, options: options.data }}
            >
                <SpecificationInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
