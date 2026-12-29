import { describe, test } from 'vitest';
import { apply } from './apply';
import { create } from './create';
import type { CreateOpts } from './utils';

const OPTIONS: [name: string, opts: CreateOpts][] = [
  ['default', {}],
  ['minify', { transform: 'minify' }],
  ['maximize', { transform: 'maximize' }],
  ['serialize', { transform: 'serialize' }],
  ['impact', { optimize: 'impact' }],
];

/**
 * Small deterministic PRNG (mulberry32), so that the generated pairs are the same on every run
 */
function random(seed: number): () => number {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A small set of values so that elements repeat, which is what makes `copy` and `match` interesting
const VALUES: unknown[] = ['a', 'b', 'c', 1, 2, 3, { id: 1 }, { id: 2 }, [1], null];

function pick(next: () => number): unknown {
  return VALUES[Math.floor(next() * VALUES.length)];
}

function randomArray(next: () => number, maxLength: number): unknown[] {
  const length = Math.floor(next() * (maxLength + 1));
  return Array.from({ length }, () => pick(next));
}

function editedArray(next: () => number, input: unknown[], edits: number): unknown[] {
  const output = [...input];

  for (let i = 0; i < edits; i++) {
    const kind = Math.floor(next() * 3);
    const index = Math.floor(next() * (output.length + 1));

    if (kind === 0 && output.length > 0) output.splice(Math.min(index, output.length - 1), 1);
    else if (kind === 1) output.splice(index, 0, pick(next));
    else if (output.length > 0) output[Math.min(index, output.length - 1)] = pick(next);
  }

  return output;
}

describe('array diff', () => {
  describe('issue #46', () => {
    test.for([
      [
        ['apple', 'banana', 'cherry', 'damson', 'elder'],
        ['banana', 'cherry', 'fig', 'elder'],
      ],
      [
        ['c', 0, [0, 3], 'a'],
        [3, 'a'],
      ],
      [[3, 0], []],
      [[null, 3], [2]],
    ] as [input: unknown[], output: unknown[]][])('(%s, %s)', ([input, output], { expect }) => {
      for (const [name, opts] of OPTIONS) {
        expect(apply(input, create(input, output, opts)), name).toEqual(output);
      }
    });
  });

  describe('round trip', () => {
    test.for(OPTIONS)('%s', ([, opts], { expect }) => {
      const next = random(0x5eed);

      // Unrelated arrays of up to 5 elements
      for (let i = 0; i < 250; i++) {
        const input = randomArray(next, 5);
        const output = randomArray(next, 5);
        expect(apply(input, create(input, output, opts))).toEqual(output);
      }

      // An array of up to 12 elements, edited in 1 to 4 places
      for (let i = 0; i < 200; i++) {
        const input = randomArray(next, 12);
        const output = editedArray(next, input, 1 + Math.floor(next() * 4));
        expect(apply(input, create(input, output, opts))).toEqual(output);
      }
    });
  });
});
