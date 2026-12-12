import { describe, expect, it } from 'vitest';
import { toApiQuery, toQuery } from '@/lib/utils/query';

describe('toQuery', () => {
    it('repeats the name for every value of an array', () => {
        expect(toQuery({ 'with[]': ['parent', 'subscription'] })).toBe('with%5B%5D=parent&with%5B%5D=subscription');
    });

    it('skips empty values', () => {
        expect(toQuery({ 'filter.name': '', page: '2' })).toBe('page=2');
    });

    it('skips the missing values of the search params', () => {
        expect(toQuery({ 'filter.name': undefined, page: '2' })).toBe('page=2');
    });
});

describe('toApiQuery', () => {
    it('turns a filter name into the API format', () => {
        expect(toApiQuery({ 'filter.name': 'Acme' })).toBe('filter%5Bname%5D=Acme');
    });

    it('turns a trailing index into brackets', () => {
        expect(toApiQuery({ 'show.0': 'with-deleted' })).toBe('show%5B0%5D=with-deleted');
        expect(toApiQuery({ 'filter.price.1': '100' })).toBe('filter%5Bprice%5D%5B1%5D=100');
    });

    it('keeps other names as they are', () => {
        expect(toApiQuery({ page: '2', 'with[]': ['parent'] })).toBe('page=2&with%5B%5D=parent');
    });
});
