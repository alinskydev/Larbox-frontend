import type { ReactNode } from 'react';
import Button from '@/components/layout/Button';
import ResourceAction from '@/components/resource/ResourceAction';
import type { Model } from '@/models/base';
import { getTranslator } from '@/utils/locale';
import { getPermissions } from '@/utils/user';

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
    const can = await getPermissions();

    const recordUrl = `${url}/${record.id}`;
    const isDeleted = Boolean(record.is_deleted);

    return (
        <>
            {!isDeleted && can(`${url}/show`) && (
                <Button href={`/${recordUrl}`} color="link">
                    {__('Открыть')}
                </Button>
            )}
            {!isDeleted && can(`${url}/delete`) && (
                <ResourceAction method="DELETE" url={recordUrl} color="danger" confirmText={deleteText}>
                    {__('Удалить')}
                </ResourceAction>
            )}
            {isDeleted && can(`${url}/restore`) && (
                <ResourceAction method="DELETE" url={`${recordUrl}/restore`} color="link">
                    {__('Восстановить')}
                </ResourceAction>
            )}
        </>
    );
}
