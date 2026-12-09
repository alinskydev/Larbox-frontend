import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import type { Model } from '@/lib/models/base';

interface Props {
    url: string;
    record: Model;
    isSuperadminOnly?: boolean;
}

export default function ResourceRestoreButton({ url, record, isSuperadminOnly = false }: Props): ReactNode {
    if (!record.is_deleted) return null;

    const button = (
        <ResourceAction method="DELETE" url={`${url}/${record.id}/restore`} color="link" title="Восстановить">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className="size-5">
                <path d="M5 2L2 5l3 3M2 5h7.5a4 4 0 0 1 0 8.5H4" />
            </svg>
        </ResourceAction>
    );

    if (isSuperadminOnly) return <SuperadminOnly>{button}</SuperadminOnly>;

    return <Can permission={`${url}/restore`}>{button}</Can>;
}
