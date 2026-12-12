export type Replacements = Record<string, string | number>;
export type Translator = (text: string, replacements?: Replacements) => string;

export function dataGet(data: unknown, path: string): unknown {
    if (isObject(data) && data[path] !== undefined) return data[path];

    let value = data;

    for (const key of path.split('.')) {
        if (!isObject(value)) return undefined;

        value = value[key];
    }

    return value;
}

export function dataGetText(data: unknown, path: string): string {
    const value = dataGet(data, path);
    const isText = typeof value === 'string' || typeof value === 'number';

    return isText ? String(value) : '';
}

export function replacePlaceholders(text: string, replacements: Replacements = {}): string {
    return Object.entries(replacements).reduce(
        (result, [key, value]) => result.replaceAll(`:${key}`, String(value)),
        text,
    );
}

export function toArray<T>(value?: T | T[] | null): T[] {
    if (value === null || value === undefined) return [];
    if (Array.isArray(value)) return value;

    return [value];
}

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
}
