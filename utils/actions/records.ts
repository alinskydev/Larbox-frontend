'use server';

import type { Paginated } from '@/types/response';
import { request } from '@/utils/api';
import { dataGetText } from '@/utils/data';
import { type Params, toApiQuery } from '@/utils/query';

export interface RecordOption {
    id: number;
    name: string;
}

export async function searchRecords(
    url: string,
    field: string,
    params: Params,
    search: string = '',
): Promise<RecordOption[]> {
    const query = toApiQuery({ ...params, [`filter.${field}`]: search });
    const response = await request<Paginated<{ id: number }>>('GET', `${url}?${query}`);

    if (!response.ok) return [];

    const records = response.data.data;

    return records.map((record) => ({
        id: record.id,
        name: dataGetText(record, field),
    }));
}
