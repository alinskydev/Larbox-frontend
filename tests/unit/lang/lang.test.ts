import { describe, expect, it } from 'vitest';
import en from '@/lang/en.json';
import uz from '@/lang/uz.json';

describe('translations', () => {
    it('have the same texts in every language in the same order', () => {
        expect(Object.keys(uz)).toEqual(Object.keys(en));
    });

    it('are sorted alphabetically by the Russian text', () => {
        for (const dictionary of [en, uz]) {
            const texts = Object.keys(dictionary);

            expect(texts).toEqual([...texts].sort((a, b) => a.localeCompare(b, 'ru')));
        }
    });

    it('have no empty texts', () => {
        expect([...Object.values(en), ...Object.values(uz)]).not.toContain('');
    });

    it('keep the placeholders of the original text', () => {
        for (const dictionary of [en, uz] as Record<string, string>[]) {
            for (const [text, translation] of Object.entries(dictionary)) {
                for (const placeholder of text.match(/:\w+/g) ?? []) {
                    expect(translation).toContain(placeholder);
                }
            }
        }
    });
});
