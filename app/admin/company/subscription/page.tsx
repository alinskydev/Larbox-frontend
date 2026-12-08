import type { ReactNode } from 'react';
import TextInput from '@/components/inputs/TextInput';
import ResourceIndex from '@/components/resource/ResourceIndex';
import DateTimeValue from '@/components/values/DateTimeValue';
import LongTextValue from '@/components/values/LongTextValue';
import TextValue from '@/components/values/TextValue';
import type { Subscription } from '@/models/company';
import type { PageProps } from '@/types/props';

export default function SubscriptionIndexPage({ searchParams }: PageProps): ReactNode {
    return (
        <ResourceIndex<Subscription>
            searchParams={searchParams}
            url="admin/company/subscription"
            title="Уровни подписки"
            filters={<TextInput name="name" />}
            columns={{
                'name': (subscription) => <TextValue value={subscription.name} />,
                'description': (subscription) => <LongTextValue value={subscription.description} />,
                'created_at': (subscription) => <DateTimeValue value={subscription.created_at} />,
            }}
        />
    );
}
