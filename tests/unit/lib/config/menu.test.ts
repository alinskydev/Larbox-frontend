import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import en from '@/lang/en.json';
import uz from '@/lang/uz.json';
import { menu, superadminMenu } from '@/lib/config/menu';

describe('menu', () => {
    it.each(Object.entries({ ...menu, ...superadminMenu }))(
        'item %s leads to an existing list page and is translated',
        (url, label) => {
            expect(existsSync(`src/app/(panel)/${url}/page.tsx`)).toBe(true);
            expect(en).toHaveProperty([label]);
            expect(uz).toHaveProperty([label]);
        },
    );
});
