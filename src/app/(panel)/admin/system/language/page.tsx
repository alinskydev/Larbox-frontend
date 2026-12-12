import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import BooleanValue from '@/components/values/BooleanValue';
import DateTimeValue from '@/components/values/DateTimeValue';
import ImageValue from '@/components/values/ImageValue';
import TextValue from '@/components/values/TextValue';
import type { Language } from '@/lib/models/system';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function LanguageIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/system/language';
    const params = await searchParams;
    const languages = await get<Paginated<Language>>(url, params);

    return (
        <>
            <PageHeader title={__('Языки')} />

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.search" label="Название или код" />
                <SelectInput name="filter.is_active" emptyText="Все" options={{ '0': 'Нет', '1': 'Да' }} />
                <SelectInput name="filter.is_main" emptyText="Все" options={{ '0': 'Нет', '1': 'Да' }} />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={languages.data}
                columns={{
                    id: (language) => <TextValue value={language.id} />,
                    image: (language) => <ImageValue value={language.image} />,
                    name: (language) => <TextValue value={language.name} />,
                    code: (language) => <TextValue value={language.code} />,
                    is_active: (language) => <BooleanValue value={language.is_active} />,
                    is_main: (language) => <BooleanValue value={language.is_main} />,
                    created_at: (language) => <DateTimeValue value={language.created_at} />,
                }}
                actions={(language) => (
                    <>
                        <ResourceShowButton url={url} record={language} isSuperadminOnly />
                        <ResourceUpdateButton url={url} record={language} isSuperadminOnly />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={languages.meta} />
        </>
    );
}
