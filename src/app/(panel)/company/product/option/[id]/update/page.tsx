import type { ReactNode } from 'react';
import OptionInputs from '@/app/(panel)/company/product/option/_components/OptionInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Option } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getLocale, getTranslator } from '@/lib/utils/locale';

export default async function OptionUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();

    const url = 'company/product/option';
    const { id } = await params;
    const option = await get<Option>(`${url}/${id}`);

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={option.name[locale] ?? ''} backUrl={`/${url}`} />

            <Form
                key={option.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={option}
            >
                <OptionInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
