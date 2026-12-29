import { afterEach, describe, test } from 'vitest';
import { apply } from './apply';
import { PointerError } from './error';
import { type Patch, serialize } from './patch';
import { Pointer } from './pointer';

const proto = Object.prototype as unknown as Record<string, unknown>;
const originalIsEnumerable = Object.getOwnPropertyDescriptor(Object.prototype, 'propertyIsEnumerable');

afterEach(() => {
  // Keep a regression in one test from leaking into the others
  delete proto.polluted;
  Object.defineProperty(Object.prototype, 'propertyIsEnumerable', originalIsEnumerable as PropertyDescriptor);
});

describe('Prototype pollution', () => {
  describe('pointers through __proto__ are rejected', () => {
    test.for([
      ['add', [['+', '/__proto__/polluted', 1]]],
      ['add (maxi)', [{ op: 'add', path: '/__proto__/polluted', value: 1 }]],
      ['add (serial)', serialize([['+', '/__proto__/polluted', 1]])],
      ['add (nested)', [['+', '/nested/__proto__/polluted', 1]]],
      ['add (non-string token)', JSON.parse('[["+", {"tokens": [["__proto__"], "polluted"]}, 1]]')],
      ['replace', [['~', '/__proto__/polluted', 1]]],
      ['remove', [['-', '/__proto__/propertyIsEnumerable']]],
      ['copy to', [['^', '/x', '/__proto__/polluted']]],
      ['copy from', [['^', '/__proto__', '/y']]],
      ['move to', [['>', '/x', '/__proto__/polluted']]],
      ['move from', [['>', '/__proto__/propertyIsEnumerable', '/y']]],
      ['test', [['?', '/__proto__/polluted', 1]]],
      ['add as the final key', [['+', '/__proto__', { polluted: 1 }]]],
      ['replace as the final key', [['~', '/__proto__', { polluted: 1 }]]],
      ['move as the final key', [['>', '/nested', '/__proto__']]],
    ] as [string, Patch][])('%s', ([, patch], { expect }) => {
      expect(() => apply({ x: 1, nested: {} }, patch)).toThrow(PointerError);
      expect(Object.hasOwn(Object.prototype, 'polluted')).toBe(false);
      expect(Object.hasOwn(Object.prototype, 'propertyIsEnumerable')).toBe(true);
    });
  });

  test('constructor.prototype is not reachable', ({ expect }) => {
    expect(() => apply({}, [['+', '/constructor/prototype/polluted', 1]])).toThrow(PointerError);
    expect(Object.hasOwn(Object.prototype, 'polluted')).toBe(false);
  });

  test('constructor and prototype remain usable as ordinary keys', ({ expect }) => {
    const a = { constructor: { prototype: {} } };
    expect(apply(a, [['+', '/constructor/prototype/ok', 1]])).toEqual({ constructor: { prototype: { ok: 1 } } });
  });

  test('__proto__ remains usable as a Map key', ({ expect }) => {
    const result = apply(new Map(), [
      ['+', '/__proto__', {}],
      ['+', '/__proto__/ok', 1],
    ]);
    expect(Object.getPrototypeOf(result)).toBe(Map.prototype);
    expect(result).toEqual(new Map([['__proto__', { ok: 1 }]]));
  });

  test('Pointer methods reject __proto__ when used directly', ({ expect }) => {
    const ptr = Pointer.from('/__proto__/polluted');
    expect(() => ptr.set({}, 1)).toThrow(PointerError);
    expect(() => ptr.push({}, 1)).toThrow(PointerError);
    expect(() => ptr.get({})).toThrow(PointerError);
    expect(() => ptr.delete({})).toThrow(PointerError);
    expect(Object.hasOwn(Object.prototype, 'polluted')).toBe(false);
  });

  test('an own __proto__ key in a cloned value stays plain data', ({ expect }) => {
    const evil = '{"__proto__": {"polluted": 1}}';
    const fromTarget = apply(JSON.parse(evil), []) as any;
    const fromPatch = (apply({}, [['+', '/x', JSON.parse(evil)]]) as any).x;

    for (const result of [fromTarget, fromPatch]) {
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
      expect(result.polluted).toBeUndefined();
      expect(JSON.stringify(result)).toBe('{"__proto__":{"polluted":1}}');
    }
  });
});
