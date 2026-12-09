import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import LocalizedValue from '@/components/values/LocalizedValue';
import type { Specification } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getLocale, getTranslator } from '@/lib/utils/locale';

export default async function SpecificationShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();

    const url = 'company/product/specification';
    const { id } = await params;
    const specification = await get<Specification>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={specification.name[locale] ?? ''} backUrl={`/${url}`}>
                <Can permission="company/product/option/index">
                    <Button href={`/company/product/option?filter.specification_id=${id}`}>{__('Опции')}</Button>
                </Can>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <LocalizedValue value={specification.name} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={specification.created_at} />
                </ResourceField>
                <ResourceField name="description" className="col-span-full">
                    <LocalizedValue value={specification.description} />
                </ResourceField>
            </FormSection>
        </>
    );
}
