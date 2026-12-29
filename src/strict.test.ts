import { describe, test } from 'vitest';
import { apply } from './apply';
import { create } from './create';
import { MissingError, PointerError } from './error';
import type { Patch } from './patch';
import { Pointer } from './pointer';

describe('Invalid pointers', () => {
  test.for([['foo'], ['foo/bar'], [' /foo'], ['#/foo']])('%j must start with "/"', ([path], { expect }) => {
    expect(() => Pointer.from(path)).toThrow(PointerError);
    expect(() => apply({ foo: 1 }, [{ op: 'add', path, value: 2 }])).toThrow(PointerError);
  });

  test('an invalid pointer never matches', ({ expect }) => {
    expect(Pointer.from('').asymmetricMatch('foo')).toBe(false);
    expect(Pointer.from('/foo').asymmetricMatch('foo')).toBe(false);
  });
});

describe('Array indices', () => {
  const malformed = ['-1', '01', '00', '1e0', '1.5', '0x1', ' 1', '+1', '', 'foo'];
  test.for(malformed)('malformed index %j is rejected by every operation', (index, { expect }) => {
    const path = `/${index}`;
    for (const op of [
      ['+', path, 'x'],
      ['~', path, 'x'],
      ['-', path],
      ['?', path, 2],
      ['^', path, '/0'],
      ['>', path, '/0'],
      ['^', '/0', path],
      ['>', '/0', path],
    ]) {
      expect(() => apply([1, 2, 3], [op] as Patch)).toThrow(PointerError);
    }
  });

  test('malformed index in the middle of a path is rejected', ({ expect }) => {
    expect(() => apply([{ a: 1 }, { a: 2 }], [['~', '/01/a', 3]])).toThrow(PointerError);
  });

  test.for([
    ['add', ['+', '/3', 'x']],
    ['replace', ['~', '/2', 'x']],
    ['replace -', ['~', '/-', 'x']],
    ['remove', ['-', '/2']],
    ['copy', ['^', '/0', '/3']],
    // The value is removed first, which leaves a single element
    ['move', ['>', '/0', '/2']],
  ] as [string, Patch[number]][])('out-of-bounds %s is rejected', ([, op], { expect }) => {
    expect(() => apply([1, 2], [op])).toThrow();
  });

  test.for([
    ['add at the end', ['+', '/2', 'x'], [1, 2, 'x']],
    ['add with -', ['+', '/-', 'x'], [1, 2, 'x']],
    ['add at the start', ['+', '/0', 'x'], ['x', 1, 2]],
    ['replace the last', ['~', '/1', 'x'], [1, 'x']],
    ['move to the end', ['>', '/0', '/1'], [2, 1]],
    ['move with -', ['>', '/0', '/-'], [2, 1]],
    ['numeric token', ['+', new Pointer([1]), 'x'], [1, 'x', 2]],
  ] as [string, Patch[number], unknown][])('%s still works', ([, op, expected], { expect }) => {
    expect(apply([1, 2], [op])).toEqual(expected);
  });

  test('object tokens are resolved once, from their string form', ({ expect }) => {
    const token = (str: string, num: number) => new Pointer([{ toString: () => str, valueOf: () => num } as never]);

    for (const op of ['~', '+'] as const) {
      expect(() => apply([1, 2], [[op, token('5', NaN), 'x']])).toThrow(MissingError);
      expect(() => apply([1, 2], [[op, token('5', 0), 'x']])).toThrow(MissingError);
    }
    expect(apply([1, 2], [['~', token('1', 0), 'x']])).toEqual([1, 'x']);
    expect(apply([1, 2], [['+', token('1', 0), 'x']])).toEqual([1, 'x', 2]);
    expect(apply([1, 2], [['-', token('1', 0)]])).toEqual([1]);
    expect(apply([1, 2], [['+', token('-', 0), 'x']])).toEqual([1, 2, 'x']);
  });

  test('object tokens stay usable as Map keys', ({ expect }) => {
    const key = {};
    expect(apply(new Map(), [['+', new Pointer([key]), 1]])).toEqual(new Map([[key, 1]]));
  });

  test('index-like keys on objects are unaffected', ({ expect }) => {
    expect(
      apply({}, [
        ['+', '/01', 'a'],
        ['+', '/-1', 'b'],
      ]),
    ).toEqual({ '01': 'a', '-1': 'b' });
  });
});

describe('create between arrays and other types', () => {
  test.for([
    [[], { a: 1 }],
    [{ a: [] }, { a: { x: 1 } }],
    [{}, []],
    [{ a: { x: 1 } }, { a: [] }],
    [[1], { 0: 1 }],
    [{ length: 1, 0: 1 }, [1]],
  ])('%j -> %j', ([input, output], { expect }) => {
    for (const opts of [{}, { optimize: 'impact' }, { transform: 'maximize' }, { transform: 'serialize' }] as const) {
      const result = apply(input, create(input, output, opts as {}));
      expect(result).toEqual(output);
      expect(JSON.stringify(result)).toBe(JSON.stringify(output));
    }
  });

  test('the patch is a replacement', ({ expect }) => {
    expect(create([], { a: 1 })).toEqual([['~', Pointer.from(''), { a: 1 }]]);
    expect(create({}, [])).toEqual([['~', Pointer.from(''), []]]);
  });
});
