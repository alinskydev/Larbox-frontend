import { describe, expect, it } from 'vitest';
import en from '@/lang/en.json';
import uz from '@/lang/uz.json';

describe('translations', () => {
    it('have the same texts in every language', () => {
        expect(Object.keys(uz).sort()).toEqual(Object.keys(en).sort());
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
