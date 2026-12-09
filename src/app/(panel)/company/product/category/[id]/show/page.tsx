import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import LocalizedValue from '@/components/values/LocalizedValue';
import TextValue from '@/components/values/TextValue';
import type { Category } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CategoryShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/category';
    const { id } = await params;
    const category = await get<Category>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={category.localized_name} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <LocalizedValue value={category.name} />
                </ResourceField>
                <ResourceField name="parent_id">
                    <TextValue value={category.ancestors?.map((ancestor) => ancestor.localized_name).join(' | ')} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={category.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
