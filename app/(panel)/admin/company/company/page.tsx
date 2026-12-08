import type { ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceIndex from '@/components/resource/ResourceIndex';
import ResourceRowActions from '@/components/resource/ResourceRowActions';
import DateTimeValue from '@/components/values/DateTimeValue';
import EmailValue from '@/components/values/EmailValue';
import ImageValue from '@/components/values/ImageValue';
import TextValue from '@/components/values/TextValue';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';

const url = 'admin/company/company';

export default function CompanyIndexPage({ searchParams }: PageProps): ReactNode {
    return (
        <ResourceIndex<Company>
            searchParams={searchParams}
            url={url}
            title="Компании"
            relations={['parent', 'subscription', 'director']}
            filters={
                <>
                    <TextInput name="name" />
                    <SelectInput
                        name="is_root"
                        label="Головные и дочерние"
                        emptyText="Все"
                        options={{ '1': 'Только головные', '0': 'Только дочерние' }}
                    />
                </>
            }
            columns={{
                'logo': (company) => <ImageValue value={company.logo} />,
                'name': (company) => <TextValue value={company.name} />,
                'parent_id': (company) => <TextValue value={company.parent?.name} />,
                'subscription_id': (company) => <TextValue value={company.subscription?.name} />,
                'director.username': (company) => <EmailValue value={company.director?.username} />,
                'created_at': (company) => <DateTimeValue value={company.created_at} />,
            }}
            actions={(company) => (
                <ResourceRowActions
                    url={url}
                    record={company}
                    deleteText="Удалить компанию? Дочерние компании тоже будут удалены."
                />
            )}
        />
    );
}
