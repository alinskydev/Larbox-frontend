import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import type { Paginated } from '@/lib/types/response';
import { getTranslator } from '@/lib/utils/locale';
import { type Params, toQuery } from '@/lib/utils/query';

interface Props {
    params: Params;
    meta: Paginated<unknown>['meta'];
}

export default async function ResourcePagination({ params, meta }: Props): Promise<ReactNode> {
    const __ = await getTranslator();
    const { current_page: page, last_page: lastPage, total } = meta;

    function pageUrl(page: number): string {
        return `?${toQuery({ ...params, page: String(page) })}`;
    }

    return (
        <div className="flex items-center gap-3 text-gray-600">
            <span className="flex-1">
                {__('Всего')}: {total}
            </span>

            {page > 1 && <Button href={pageUrl(page - 1)}>←</Button>}
            <span>
                {page} / {lastPage}
            </span>
            {page < lastPage && <Button href={pageUrl(page + 1)}>→</Button>}
        </div>
    );
}
