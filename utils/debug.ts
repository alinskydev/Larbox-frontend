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

const limit = 500;
const storage = globalThis as typeof globalThis & { debugEntries?: DebugEntry[] };

export const entries = (storage.debugEntries ??= []);

export async function recordRequest(
    method: string,
    url: string,
    response: Response,
    duration: number,
    body = new FormData(),
): Promise<void> {
    const [path = '', query] = url.split('?');
    const params = [...new URLSearchParams(query), ...body];
    const text = await response.text();

    entries.unshift({
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('ru'),
        method: String(body.get('_method') ?? method),
        path,
        params: params.map(([name, value]) => `${name}: ${formatParam(name, value)}`).join('\n'),
        status: response.status,
        duration,
        response: formatJson(text),
    });

    entries.splice(limit);
}

function formatParam(name: string, value: string | File): string {
    if (name.includes('password')) return '********';

    return value instanceof File ? value.name : value;
}

function formatJson(text: string): string {
    try {
        return JSON.stringify(JSON.parse(text), null, 4);
    } catch {
        return text;
    }
}
