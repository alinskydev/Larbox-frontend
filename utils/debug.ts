import type { HttpMethod } from '@/types/request';

export interface DebugEntry {
    id: string;
    time: string;
    method: string;
    path: string;
    params: string;
    status: number;
    duration: number;
    response: string;
}

interface SentRequest {
    method: HttpMethod;
    url: string;
    body?: FormData;
    duration: number;
    response: Response;
}

declare global {
    var debugEntries: DebugEntry[] | undefined;
}

const maxEntries = 500;

export const entries: DebugEntry[] = (globalThis.debugEntries ??= []);

export async function recordRequest({
    method,
    url,
    body = new FormData(),
    duration,
    response,
}: SentRequest): Promise<void> {
    const [path = '', query] = url.split('?');
    const responseText = await response.text();

    entries.unshift({
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('ru'),
        method: String(body.get('_method') ?? method),
        path,
        params: formatParams([...new URLSearchParams(query), ...body]),
        status: response.status,
        duration,
        response: formatJson(responseText),
    });

    entries.splice(maxEntries);
}

function formatParams(params: [string, FormDataEntryValue][]): string {
    const lines = params.map(([name, value]) => {
        const text = value instanceof File ? value.name : value;

        return `${name}: ${text}`;
    });

    return lines.join('\n');
}

function formatJson(text: string): string {
    try {
        return JSON.stringify(JSON.parse(text), null, 4);
    } catch {
        return text;
    }
}
