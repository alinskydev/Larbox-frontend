import type { ReactNode } from 'react';
import Can from '@/components/layout/Can';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import type { Model } from '@/models/base';
import { getTranslator } from '@/utils/locale';

interface Props {
    url: string;
    record: Model;
    confirmText?: string;
}

export default async function ResourceDeleteButton({
    url,
    record,
    confirmText = 'Удалить запись?',
}: Props): Promise<ReactNode> {
    const __ = await getTranslator();

    if (record.is_deleted) return null;

    return (
        <Can permission={`${url}/delete`}>
            <ResourceAction method="DELETE" url={`${url}/${record.id}`} color="danger" confirmText={confirmText}>
                {__('Удалить')}
            </ResourceAction>
        </Can>
    );
}
