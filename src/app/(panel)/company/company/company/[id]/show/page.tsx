import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import ImageValue from '@/components/values/ImageValue';
import LinkValue from '@/components/values/LinkValue';
import RowsValue from '@/components/values/RowsValue';
import TextValue from '@/components/values/TextValue';
import type { Company } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CompanyShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/company/company';
    const { id } = await params;
    const company = await get<Company>(`${url}/${id}`, {
        'with[]': ['parent', 'subscription', 'credential', 'director.profile'],
    });

    const { director } = company;

    return (
        <>
            <PageHeader title={company.name} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={company.name} />
                </ResourceField>
                <ResourceField name="address">
                    <TextValue value={company.address} />
                </ResourceField>
                <ResourceField name="subscription_id">
                    <TextValue value={company.subscription?.name} />
                </ResourceField>
                <ResourceField name="parent_id">
                    <TextValue value={company.parent?.name} />
                </ResourceField>
                <ResourceField name="logo">
                    <ImageValue value={company.logo} hasZoom />
                </ResourceField>
            </FormSection>

            <FormSection title="Директор">
                <ResourceField name="director.username">
                    <LinkValue value={director?.username} href={`mailto:${director?.username}`} />
                </ResourceField>
                <ResourceField name="director.phone">
                    <LinkValue value={director?.phone} href={`tel:+${director?.phone}`} />
                </ResourceField>
            </FormSection>

            <FormSection title="Чаты Telegram" className="*:col-span-full empty:before:content-['—']">
                <RowsValue
                    value={company.credential?.telegram_chats}
                    columns={{
                        'credential.telegram_chats.*.name': (chat) => <TextValue value={chat.name} />,
                        'credential.telegram_chats.*.chat_id': (chat) => <TextValue value={chat.chat_id} />,
                    }}
                />
            </FormSection>
        </>
    );
}
