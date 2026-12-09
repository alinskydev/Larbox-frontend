import { cookies } from 'next/headers';
import { describe, expect, it, vi } from 'vitest';
import { getLocale, getTranslator } from '@/lib/utils/locale';

vi.unmock('@/lib/utils/locale');

describe('getLocale', () => {
    it('takes the locale from the cookie', async () => {
        (await cookies()).set('locale', 'uz');

        expect(await getLocale()).toBe('uz');
    });

    it('falls back to the default locale for an unknown one', async () => {
        (await cookies()).set('locale', 'de');

        expect(await getLocale()).toBe('ru');
    });

    it('falls back to the default locale without the cookie', async () => {
        expect(await getLocale()).toBe('ru');
    });
});

describe('getTranslator', () => {
    it('translates the text and replaces the placeholders', async () => {
        (await cookies()).set('locale', 'en');

        const __ = await getTranslator();

        expect(__('Сбросить')).toBe('Reset');
        expect(__('Повторите попытку :time', { time: 'in 5 seconds' })).toBe('Try again in 5 seconds');
    });

    it('keeps the text in the default locale', async () => {
        const __ = await getTranslator();

        expect(__('Сбросить')).toBe('Сбросить');
    });
});
