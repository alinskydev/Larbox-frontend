import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import ImagesValue from '@/components/values/ImagesValue';
import TextValue from '@/components/values/TextValue';
import type { Brand } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { toArray } from '@/lib/utils/data';
import { getTranslator } from '@/lib/utils/locale';

export default async function BrandShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/brand';
    const { id } = await params;
    const brand = await get<Brand>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={brand.name} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={brand.name} />
                </ResourceField>
                <ResourceField name="image">
                    <ImagesValue value={toArray(brand.image_thumbs)} path="scaleDown_100.raw" hasZoom />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={brand.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
