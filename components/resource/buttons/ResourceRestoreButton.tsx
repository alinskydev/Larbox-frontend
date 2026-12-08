import type { ReactNode } from 'react';
import Can from '@/components/layout/Can';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import type { Model } from '@/models/base';
import { getTranslator } from '@/utils/locale';

interface Props {
    url: string;
    record: Model;
}

export default async function ResourceRestoreButton({ url, record }: Props): Promise<ReactNode> {
    const __ = await getTranslator();

    if (!record.is_deleted) return null;

    return (
        <Can permission={`${url}/restore`}>
            <ResourceAction method="DELETE" url={`${url}/${record.id}/restore`} color="link">
                {__('Восстановить')}
            </ResourceAction>
        </Can>
    );
}
