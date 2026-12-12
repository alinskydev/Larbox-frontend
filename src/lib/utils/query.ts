import { toArray } from '@/lib/utils/data';

export type Params = Record<string, string | string[] | undefined>;

export function toQuery(params: Params): string {
    const query = new URLSearchParams();

    for (const [name, values] of Object.entries(params)) {
        for (const value of toArray(values)) {
            if (value !== '') query.append(name, value);
        }
    }

    return query.toString();
}

export function toApiQuery(params: Params): string {
    const apiParams: Params = {};

    for (const [name, value] of Object.entries(params)) {
        const apiName = name.replace(/\.(\d+)$/, '[$1]').replace(/^filter\.([^[]+)/, 'filter[$1]');

        apiParams[apiName] = value;
    }

    return toQuery(apiParams);
}
