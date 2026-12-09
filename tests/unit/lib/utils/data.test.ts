import { describe, expect, it } from 'vitest';
import { dataGet, dataGetText, replacePlaceholders, toArray } from '@/lib/utils/data';

describe('dataGet', () => {
    it('reads a nested value by a dot path', () => {
        expect(dataGet({ director: { profile: { name: 'Ann' } } }, 'director.profile.name')).toBe('Ann');
    });

    it('reads an array item by its index', () => {
        expect(dataGet({ chats: [{ name: 'Sales' }] }, 'chats.0.name')).toBe('Sales');
    });

    it('prefers a key that contains dots', () => {
        expect(dataGet({ 'record_limits.user': 5, 'record_limits': { user: 7 } }, 'record_limits.user')).toBe(5);
    });

    it('returns undefined when a part of the path is missing', () => {
        expect(dataGet({ director: null }, 'director.username')).toBeUndefined();
    });
});

describe('dataGetText', () => {
    it('turns a number into text', () => {
        expect(dataGetText({ price: 10 }, 'price')).toBe('10');
    });

    it('returns an empty string for an object or a missing value', () => {
        expect(dataGetText({ logo: { url: 'logo.png' } }, 'logo')).toBe('');
        expect(dataGetText({}, 'name')).toBe('');
    });
});

describe('replacePlaceholders', () => {
    it('replaces every placeholder', () => {
        expect(replacePlaceholders(':count of :total, :count', { count: 2, total: 5 })).toBe('2 of 5, 2');
    });

    it('keeps the text without replacements', () => {
        expect(replacePlaceholders('Сохранить')).toBe('Сохранить');
    });
});

describe('toArray', () => {
    it('wraps a single value', () => {
        expect(toArray('a')).toEqual(['a']);
        expect(toArray('')).toEqual(['']);
    });

    it('keeps an array', () => {
        expect(toArray(['a', 'b'])).toEqual(['a', 'b']);
    });

    it('turns null and undefined into an empty array', () => {
        expect(toArray(null)).toEqual([]);
        expect(toArray(undefined)).toEqual([]);
    });
});
