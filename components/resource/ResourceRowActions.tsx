import type { ReactNode } from 'react';
import Button from '@/components/layout/Button';
import Can from '@/components/layout/Can';
import ResourceAction from '@/components/resource/ResourceAction';
import type { Model } from '@/models/base';
import { getTranslator } from '@/utils/locale';

interface Props {
    url: string;
    record: Model;
    deleteText?: string;
}

export default async function ResourceRowActions({
    url,
    record,
    deleteText = 'Удалить запись?',
}: Props): Promise<ReactNode> {
    const __ = await getTranslator();
    const recordUrl = `${url}/${record.id}`;

    if (record.is_deleted) {
        return (
            <Can permission={`${url}/restore`}>
                <ResourceAction method="DELETE" url={`${recordUrl}/restore`} color="link">
                    {__('Восстановить')}
                </ResourceAction>
            </Can>
        );
    }

    return (
        <>
            <Can permission={`${url}/show`}>
                <Button href={`/${recordUrl}`} color="link">
                    {__('Открыть')}
                </Button>
            </Can>
            <Can permission={`${url}/delete`}>
                <ResourceAction method="DELETE" url={recordUrl} color="danger" confirmText={deleteText}>
                    {__('Удалить')}
                </ResourceAction>
            </Can>
        </>
    );
}
