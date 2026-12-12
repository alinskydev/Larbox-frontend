import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceDownloadButton from '@/components/resource/buttons/ResourceDownloadButton';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import HtmlValue from '@/components/values/HtmlValue';
import ImagesValue from '@/components/values/ImagesValue';
import LinkValue from '@/components/values/LinkValue';
import ListValue from '@/components/values/ListValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { Product } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getLocale, getTranslator } from '@/lib/utils/locale';

export default async function ProductShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();

    const url = 'company/product/product';
    const { id } = await params;
    const product = await get<Product>(`${url}/${id}`, {
        'with[]': ['parent', 'category.ancestors', 'brand', 'options', 'price'],
    });

    return (
        <>
            <PageHeader title={product.full_name} backUrl={`/${url}`}>
                <ResourceDownloadButton url={`${url}/${id}`} params={{ 'format': 'pdf' }}>
                    {__('Скачать PDF')}
                </ResourceDownloadButton>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={product.name} />
                </ResourceField>
                <ResourceField name="parent_id">
                    <LinkValue value={product.parent?.full_name} href={`/${url}/${product.parent_id}/show`} />
                </ResourceField>
                <ResourceField name="category_id">
                    <TextValue value={product.category?.full_localized_name} />
                </ResourceField>
                <ResourceField name="brand_id">
                    <TextValue value={product.brand?.name} />
                </ResourceField>
                <ResourceField name="barcode">
                    <TextValue value={product.barcode} />
                </ResourceField>
                <ResourceField name="price">
                    <NumberValue value={product.price?.price} decimals={2} />
                </ResourceField>
                <ResourceField name="options">
                    <ListValue value={product.options?.map((option) => option.name[locale] ?? '')} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={product.created_at} />
                </ResourceField>
                <ResourceField name="description" className="col-span-full">
                    <HtmlValue value={product.description[locale]} />
                </ResourceField>
                <ResourceField name="image_list" className="col-span-full">
                    <ImagesValue value={product.image_list_thumbs} path="scaleDown_100.raw" hasZoom />
                </ResourceField>
            </FormSection>
        </>
    );
}
