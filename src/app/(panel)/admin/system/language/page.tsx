import type { ReactNode } from 'react';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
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
                <TextInput name="filter.search" label="Название или код" />
                <SelectInput name="filter.is_active" emptyText="Все" options={{ '1': 'Да', '0': 'Нет' }} />
                <SelectInput name="filter.is_main" emptyText="Все" options={{ '1': 'Да', '0': 'Нет' }} />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={languages.data}
                columns={{
                    'image': (language) => <ImageValue value={language.image} />,
                    'name': (language) => <TextValue value={language.name} />,
                    'code': (language) => <TextValue value={language.code} />,
                    'is_active': (language) => <BooleanValue value={language.is_active} />,
                    'is_main': (language) => <BooleanValue value={language.is_main} />,
                    'created_at': (language) => <DateTimeValue value={language.created_at} />,
                }}
                actions={(language) => (
                    <SuperadminOnly>
                        <Button href={`/${url}/${language.id}/show`} color="link" title={__('Открыть')}>
                            <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                className="size-5"
                            >
                                <path d="M1 8q7-9 14 0q-7 9-14 0z" />
                                <circle cx="8" cy="8" r="2" />
                            </svg>
                        </Button>
                        <Button href={`/${url}/${language.id}/update`} color="link" title={__('Изменить')}>
                            <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                className="size-5"
                            >
                                <path d="M2 14l1-4L11 2l3 3L6 13zM9 4l3 3" />
                            </svg>
                        </Button>
                    </SuperadminOnly>
                )}
            />

            <ResourcePagination params={params} meta={languages.meta} />
        </>
    );
}
