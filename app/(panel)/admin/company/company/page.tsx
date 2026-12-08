import type { ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceIndex from '@/components/resource/ResourceIndex';
import DateTimeValue from '@/components/values/DateTimeValue';
import ImageValue from '@/components/values/ImageValue';
import LinkValue from '@/components/values/LinkValue';
import TextValue from '@/components/values/TextValue';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';

export default function CompanyIndexPage({ searchParams }: PageProps): ReactNode {
    return (
        <ResourceIndex<Company>
            searchParams={searchParams}
            url="admin/company/company"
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
                'director.username': ({ director }) => (
                    <LinkValue value={director?.username} href={`mailto:${director?.username}`} />
                ),
                'created_at': (company) => <DateTimeValue value={company.created_at} />,
            }}
        />
    );
}
