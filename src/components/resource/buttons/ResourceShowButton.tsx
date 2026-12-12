import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import type { Model } from '@/lib/models/base';
import { getTranslator } from '@/lib/utils/locale';
import { type Params, toQuery } from '@/lib/utils/query';

interface Props {
    url: string;
    record: Model;
    params?: Params;
    isPublic?: boolean;
    isSuperadminOnly?: boolean;
}

export default async function ResourceShowButton({
    url,
    record,
    params,
    isPublic = false,
    isSuperadminOnly = false,
}: Props): Promise<ReactNode> {
    const __ = await getTranslator();
    const query = params ? `?${toQuery(params)}` : '';

    if (record.is_deleted) return null;

    const button = (
        <Button href={`/${url}/${record.id}/show${query}`} color="link" title={__('Открыть')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className="size-5">
                <path d="M1 8q7-9 14 0q-7 9-14 0z" />
                <circle cx="8" cy="8" r="2" />
            </svg>
        </Button>
    );

    if (isPublic) return button;
    if (isSuperadminOnly) return <SuperadminOnly>{button}</SuperadminOnly>;

    return <Can permission={`${url}/show`}>{button}</Can>;
}
