export type Params = Record<string, string | string[]>;

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
}

export function dataGet(data: unknown, path: string): unknown {
    if (isObject(data) && data[path] !== undefined) return data[path];

    let value = data;

    for (const key of path.split('.')) {
        value = isObject(value) ? value[key] : undefined;
    }

    return value;
}

export function dataGetText(data: unknown, path: string): string {
    const value = dataGet(data, path);

    return typeof value === 'string' || typeof value === 'number' ? String(value) : '';
}

export function toArray<T>(value?: T | T[] | null): T[] {
    if (value === null || value === undefined) return [];

    return Array.isArray(value) ? value : [value];
}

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
        const apiName = name
            .replace(/\.(\d+)$/, '[$1]')
            .replace(/^filter\.([^[]+)/, 'filter[$1]');

        apiParams[apiName] = value;
    }

    return toQuery(apiParams);
}
