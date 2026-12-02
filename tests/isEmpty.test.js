import isEmpty from '../src/isEmpty.js'

describe('isEmpty function', () => {
    test('returns true for null input', () => {
        expect(isEmpty(null)).toBe(true);
    })

    test('returns true for undefined input', () => {
        expect(isEmpty(undefined)).toBe(true);
    })

    test('returns true for an empty array', () => {
        expect(isEmpty([])).toBe(true);
    })

    test('returns false for an array containing zero', () => {
        expect(isEmpty([0])).toBe(false);
    })

    test ('returns false for an array with length 1', () => {
        expect(isEmpty(Array(1))).toBe(false);
    })

    test('returns true for an empty string', () => {
        expect(isEmpty('')).toBe(true);
    })

    test('returns false for whitespace string', () => {
        expect(isEmpty(' ')).toBe(false);
    })

    test('returns false for normal string', () => {
        expect(isEmpty('abc')).toBe(false);
    })

    test('returns false for object with property whose values is undefined', () => {
        expect(isEmpty({ a: undefined})).toBe(false);
    })

    test('returns true for empty object', () => {
        expect(isEmpty({})).toBe(true);
    })

    test('returns true for an empty map', () => {
        expect(isEmpty(new Map())).toBe(true);
    })

    test('returns false for map with one entry', () => {
        expect(isEmpty(new Map([['a', 1]]))).toBe(false);
    })

    test('returns true for an empty set', () => {
        expect(isEmpty(new Set())).toBe(true);
    })

    test('returns false for set containing null value', () => {
        expect(isEmpty(new Set([null]))).toBe(false);
    })
})

