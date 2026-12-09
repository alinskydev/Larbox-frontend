import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import RecordInput from '@/components/inputs/RecordInput';
import SelectInput from '@/components/inputs/SelectInput';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function CategoryMovePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/category';

    return (
        <Can permission={`${url}/move`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Перемещение категории')} backUrl={`/${url}/tree`} />

            <Form action={sendRequest.bind(null, 'PATCH', `${url}/move`)} redirectUrl={`/${url}/tree`}>
                <FormSection title="Основное">
                    <RecordInput name="source_id" url="common/record/product_category_list" urlField="value" />
                    <SelectInput
                        name="position"
                        options={{
                            'before': 'Перед категорией',
                            'after': 'После категории',
                            'into': 'Внутрь категории',
                        }}
                    />
                    <RecordInput name="destination_id" url="common/record/product_category_list" urlField="value" />
                </FormSection>

                <SubmitButton>{__('Переместить')}</SubmitButton>
            </Form>
        </Can>
    );
}
