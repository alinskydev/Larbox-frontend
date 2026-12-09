import type { ReactNode } from 'react';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import BooleanValue from '@/components/values/BooleanValue';
import DateTimeValue from '@/components/values/DateTimeValue';
import ImageValue from '@/components/values/ImageValue';
import TextValue from '@/components/values/TextValue';
import type { Language } from '@/lib/models/system';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function LanguageShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/system/language';
    const { id } = await params;
    const language = await get<Language>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={language.name} backUrl={`/${url}`}>
                <SuperadminOnly>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </SuperadminOnly>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={language.name} />
                </ResourceField>
                <ResourceField name="code">
                    <TextValue value={language.code} />
                </ResourceField>
                <ResourceField name="image">
                    <ImageValue value={language.image} hasZoom />
                </ResourceField>
                <ResourceField name="is_active">
                    <BooleanValue value={language.is_active} />
                </ResourceField>
                <ResourceField name="is_main">
                    <BooleanValue value={language.is_main} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={language.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
