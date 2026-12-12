import type { HttpMethod } from '@/lib/types/request';

export interface DebugEntry {
    id: string;
    time: string;
    method: string;
    path: string;
    requestHeaders: string;
    params: string;
    status: number;
    duration: number;
    responseHeaders: string;
    response: string;
}

declare global {
    var debugEntries: DebugEntry[] | undefined;
}

const entries: DebugEntry[] = (globalThis.debugEntries ??= []);

export async function recordRequest(
    method: HttpMethod,
    url: string,
    headers: Record<string, string>,
    response: Response,
    duration: number,
    body: FormData = new FormData(),
): Promise<void> {
    const maxEntries = 500;
    const [path = '', query] = url.split('?');
    const text = await response.clone().text();

    entries.unshift({
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('ru'),
        method: String(body.get('_method') ?? method),
        path,
        requestHeaders: formatPairs(Object.entries(headers)),
        params: formatPairs([...new URLSearchParams(query), ...body]),
        status: response.status,
        duration,
        responseHeaders: formatPairs([...response.headers]),
        response: formatJson(text),
    });

    entries.splice(maxEntries);
}

export function getEntries(): DebugEntry[] {
    return [...entries];
}

export function clearEntries(): void {
    entries.length = 0;
}

function formatPairs(pairs: [string, FormDataEntryValue][]): string {
    return pairs.map(([name, value]) => `${name}: ${formatValue(name, value)}`).join('\n');
}

function formatValue(name: string, value: FormDataEntryValue): string {
    const isSecret = name === 'Authorization' || name.includes('password');

    if (value instanceof File) return value.name;
    if (isSecret && value) return '***';

    return value;
}

function formatJson(text: string): string {
    try {
        return JSON.stringify(JSON.parse(text), (key, value: unknown) => (key === 'token' ? '***' : value), 4);
    } catch {
        return text;
    }
}
