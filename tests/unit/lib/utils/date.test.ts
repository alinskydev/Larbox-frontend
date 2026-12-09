import { describe, expect, it } from 'vitest';
import { reverseDate } from '@/lib/utils/date';

describe('reverseDate', () => {
    it('turns an API date into a form date', () => {
        expect(reverseDate('2026-12-09', '-', '.')).toBe('09.12.2026');
    });

    it('keeps the time', () => {
        expect(reverseDate('09.12.2026 15:04', '.', '-')).toBe('2026-12-09 15:04');
    });

    it('keeps an empty text', () => {
        expect(reverseDate('', '-', '.')).toBe('');
    });
});
