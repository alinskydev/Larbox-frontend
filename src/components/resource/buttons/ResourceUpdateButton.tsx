import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import type { Model } from '@/lib/models/base';
import { getTranslator } from '@/lib/utils/locale';

interface Props {
    url: string;
    record: Model;
    isSuperadminOnly?: boolean;
}

export default async function ResourceUpdateButton({
    url,
    record,
    isSuperadminOnly = false,
}: Props): Promise<ReactNode> {
    const __ = await getTranslator();

    if (record.is_deleted) return null;

    const button = (
        <Button href={`/${url}/${record.id}/update`} color="link" title={__('Изменить')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className="size-5">
                <path d="M2 14l1-4L11 2l3 3L6 13zM9 4l3 3" />
            </svg>
        </Button>
    );

    if (isSuperadminOnly) return <SuperadminOnly>{button}</SuperadminOnly>;

    return <Can permission={`${url}/update`}>{button}</Can>;
}
