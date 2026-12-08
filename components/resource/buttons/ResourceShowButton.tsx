import type { ReactNode } from 'react';
import Button from '@/components/layout/Button';
import Can from '@/components/layout/Can';
import type { Model } from '@/models/base';
import { getTranslator } from '@/utils/locale';

interface Props {
    url: string;
    record: Model;
}

export default async function ResourceShowButton({ url, record }: Props): Promise<ReactNode> {
    const __ = await getTranslator();

    if (record.is_deleted) return null;

    return (
        <Can permission={`${url}/show`}>
            <Button href={`/${url}/${record.id}`} color="link">
                {__('Открыть')}
            </Button>
        </Can>
    );
}
