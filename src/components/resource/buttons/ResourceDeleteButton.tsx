import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import type { Model } from '@/lib/models/base';

interface Props {
    url: string;
    record: Model;
    confirmText?: string;
    isSuperadminOnly?: boolean;
}

export default function ResourceDeleteButton({
    url,
    record,
    confirmText = 'Удалить запись?',
    isSuperadminOnly = false,
}: Props): ReactNode {
    if (record.is_deleted) return null;

    const button = (
        <ResourceAction
            method="DELETE"
            url={`${url}/${record.id}`}
            color="danger"
            title="Удалить"
            confirmText={confirmText}
        >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className="size-5">
                <path d="M2 4h12M6 4V2h4v2M3.5 4l.5 10h8l.5-10M6.5 7v4M9.5 7v4" />
            </svg>
        </ResourceAction>
    );

    if (isSuperadminOnly) return <SuperadminOnly>{button}</SuperadminOnly>;

    return <Can permission={`${url}/delete`}>{button}</Can>;
}
