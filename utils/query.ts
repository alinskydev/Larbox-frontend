import { toArray } from '@/utils/data';

export type Params = Record<string, string | string[]>;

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
        apiParams[toApiName(name)] = value;
    }

    return toQuery(apiParams);
}

function toApiName(name: string): string {
    const lastIndex = /\.(\d+)$/;
    const filterName = /^filter\.([^[]+)/;

    return name.replace(lastIndex, '[$1]').replace(filterName, 'filter[$1]');
}
