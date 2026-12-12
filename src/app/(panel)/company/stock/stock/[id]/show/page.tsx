import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import TextValue from '@/components/values/TextValue';
import type { Stock } from '@/lib/models/stock';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function StockShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/stock/stock';
    const { id } = await params;
    const stock = await get<Stock>(`${url}/${id}`, { 'with[]': ['creator.profile'] });

    return (
        <>
            <PageHeader title={stock.name} backUrl={`/${url}`}>
                <Can permission="company/stock/product/index">
                    <Button href={`/company/stock/product?filter.stock_id=${id}`}>{__('Остатки')}</Button>
                </Can>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={stock.name} />
                </ResourceField>
                <ResourceField name="creator_id">
                    <TextValue value={stock.creator?.profile?.full_name.trim() || stock.creator?.username} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={stock.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
