export interface ApiError {
    message: string;
    errors?: Record<string, [string, ...string[]]>;
}

export interface ApiFile {
    name: string;
    type: string;
    content: string;
}

export type ApiResponse<T = unknown> =
    | { ok: true; status: number; data: T }
    | { ok: false; status: number; data: ApiError };

export interface Paginated<T> {
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
    };
}
