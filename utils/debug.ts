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

declare global {
    var debugEntries: DebugEntry[] | undefined;
}

const maxEntries = 500;

export const entries: DebugEntry[] = (globalThis.debugEntries ??= []);

export async function recordRequest(
    method: HttpMethod,
    url: string,
    response: Response,
    duration: number,
    body: FormData = new FormData(),
): Promise<void> {
    const [path = '', query] = url.split('?');
    const params = [...new URLSearchParams(query), ...body];
    const lines = params.map(([name, value]) => `${name}: ${value instanceof File ? value.name : value}`);
    const text = await response.clone().text();

    entries.unshift({
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('ru'),
        method: String(body.get('_method') ?? method),
        path,
        params: lines.join('\n'),
        status: response.status,
        duration,
        response: formatJson(text),
    });

    entries.splice(maxEntries);
}

function formatJson(text: string): string {
    try {
        return JSON.stringify(JSON.parse(text), null, 4);
    } catch {
        return text;
    }
}
