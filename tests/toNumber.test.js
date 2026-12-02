import toNumber from '../src/toNumber';

describe('toNumber function (based on phase 1 plan)', () => {
  test('number is returned as it is', () => {
    expect(toNumber(2)).toBe(2)
  });
  test('string is converted to number', () => {
    expect(toNumber('1.2')).toBe(1.2)
  });
  test('whitespaces are trimmed', () => {
    expect(toNumber('  22 ')).toBe(22)
  });
  test('bad signed hexadecimal string returns NaN', () => {
    expect(toNumber('0x00PS1E')).toBe(NaN)
  });
  test('non-numeric string returns NaN', () => {
    expect(toNumber('jalla')).toBe(NaN)
  });
  test('binary string is parsed correctly', () => {
    expect(toNumber('0b101')).toBe(5)
  });
  test('octal string is parsed correctly', () => {
    expect(toNumber('0o17')).toBe(15)
  });
  test('symbol returns NaN', () => {
    expect(toNumber(Symbol('a'))).toBe(NaN)
  });
  test('null is converted to 0', () => {
    expect(toNumber(null)).toBe(0)
  });
  test('empty string is converted to 0', () => {
    expect(toNumber('')).toBe(0)
  });
  test('objects valueOf as number is returned as number', () => {
    const input = {
        valueOf: () => 42
    };
    expect(toNumber(input)).toBe(42)
  });
  test('objects valueOf as string is converted to number', () => {
    const input = {
        valueOf: () => '55'
    };
    expect(toNumber(input)).toBe(55)
  });
})

describe('toNumber (Additional AI generated test suite)', () => {
  test.each([
    ['\t0B110\n', 6],
    ['\n0O20\t', 16],
    ['0x2A', 42],
    ['-0', -0],
  ])('converts %j to %p', (input, expected) => {
    expect(toNumber(input)).toBe(expected)
  })

  test.each(['+0x2A', '-0X2A', '0b102', '0o18'])('rejects %j', (input) => {
    expect(toNumber(input)).toBeNaN()
  })

  test.each([[true, 1], [false, 0], [undefined, NaN]])(
    'converts %p to %p', (input, expected) => {
      expect(toNumber(input)).toBe(expected)
    }
  )

  test('converts the string representation of the object returned by valueOf', () => {
    const input = { valueOf: () => ({ toString: () => '0b11' }) }
    expect(toNumber(input)).toBe(3)
  })

  test('uses toString when valueOf is unavailable', () => {
    const input = { valueOf: undefined, toString: () => '12' }
    expect(toNumber(input)).toBe(12)
  })
})
