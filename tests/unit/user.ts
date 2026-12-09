import type { CurrentUser } from '@/lib/models/user';

export function createUser(routes: string[], id: number = 2): CurrentUser {
    return {
        id,
        creator_id: 1,
        company_id: null,
        type: 'admin',
        username: 'admin@local.host',
        phone: null,
        is_excel_import_running: false,
        created_at: '2026-12-09 10:00:00',
        updated_at: '2026-12-09 10:00:00',
        all_role_routes: Object.fromEntries(routes.map((route, index) => [index, route])),
    };
}
