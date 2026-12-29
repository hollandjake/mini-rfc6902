import { describe, test } from 'vitest';
import { apply } from './apply';
import { create } from './create';
import type { CreateOpts } from './utils';

const long = 'a'.repeat(30);

const options: [string, CreateOpts][] = [
  ['default', {}],
  ['impact', { optimize: 'impact' }],
  ['maximize', { transform: 'maximize' }],
  ['minify', { transform: 'minify' }],
  ['serialize', { transform: 'serialize' }],
];

describe.for(options)('array patches turn the input into the output (%s)', ([, opts]) => {
  test.for([
    // Replacing the entire array dropped the elements after the replaced part
    [
      ['c', 0, [0, 3], 'a'],
      [3, 'a'],
    ],
    // Earlier operations moved the elements that later operations referred to
    [[3, 0], []],
    [[null, 3], [2]],
    [
      [[], null],
      [null, 0],
    ],
    // Copy combined with operations that change the length
    [
      [long, 1, 2],
      [1, 2, long, long],
    ],
    [
      [1, long, 2, 3],
      [long, 2, long, 3, 4],
    ],
  ] as [unknown[], unknown[]][])('%j -> %j', ([input, output], { expect }) => {
    expect(apply(input, create(input, output, opts))).toEqual(output);
    expect(apply({ list: input }, create({ list: input }, { list: output }, opts))).toEqual({ list: output });
  });

  test('every pair of short arrays', ({ expect }) => {
    const values = [0, 'b', long];
    const arrays: unknown[][] = [[]];
    for (let i = 0; arrays[i].length < 3; i++) for (const value of values) arrays.push([...arrays[i], value]);

    const failures: unknown[] = [];
    for (const input of arrays) {
      for (const output of arrays) {
        const patch = create(input, output, opts);
        let result: unknown;
        try {
          result = apply(input, patch);
        } catch (e) {
          result = e;
        }
        if (JSON.stringify(result) !== JSON.stringify(output)) failures.push({ input, output, patch, result });
      }
    }
    expect(failures).toEqual([]);
  });
});

test('edits to a long array are kept as small operations with exact indices', ({ expect }) => {
  const input = Array.from({ length: 12 }, (_, i) => `value-${i}`);
  const output = [...input.slice(0, 2), ...input.slice(3, 11), 'new', input[11], input[0]];

  const patch = create(input, output);
  expect(JSON.parse(JSON.stringify(patch))).toEqual([
    ['^', '/0', '/12'],
    ['+', '/11', 'new'],
    ['-', '/2'],
  ]);
  expect(apply(input, patch)).toEqual(output);
});
