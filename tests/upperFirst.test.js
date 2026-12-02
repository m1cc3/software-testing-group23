import upperFirst from '../src/upperFirst.js'

describe('upperFirst function', () => {
    test('lowercase word', () => {
        expect(upperFirst('fred')).toBe('Fred');
    })

    test('uppercase word', () => {
        expect(upperFirst('FRED')).toBe('FRED');
    })

    test('mixed case and two words', () => {
        expect(upperFirst('mOrO MaaILma')).toBe('MOrO MaaILma');
    })

    test('single lowercase letter', () => {
        expect(upperFirst('a')).toBe('A');
    })

    test('empty string', () => {
        expect(upperFirst('')).toBe('');
    })

    test('default value', () => {
        expect(upperFirst()).toBe('');
    })

    test('leading whitespace', () => {
        expect(upperFirst(' hello')).toBe(' hello');
    })

    test('accented letter', () => {
        expect(upperFirst('é')).toBe('É');
    })

    test('numeric string', () => {
        expect(upperFirst('123')).toBe('123');
    })
})