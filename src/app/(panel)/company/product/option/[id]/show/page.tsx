import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import LocalizedValue from '@/components/values/LocalizedValue';
import type { Option } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getLocale, getTranslator } from '@/lib/utils/locale';

export default async function OptionShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();

    const url = 'company/product/option';
    const { id } = await params;
    const option = await get<Option>(`${url}/${id}`, { 'with[]': ['specification'] });

    return (
        <>
            <PageHeader title={option.name[locale] ?? ''} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <LocalizedValue value={option.name} />
                </ResourceField>
                <ResourceField name="specification_id">
                    <LocalizedValue value={option.specification?.name} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={option.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
