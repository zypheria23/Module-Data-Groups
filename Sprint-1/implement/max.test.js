/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]), target output: 60 (sum ignores any non-numerical elements)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

// Given an empty array
// When passed to the max function
// Then it should return -Infinity
// Delete this test.todo and replace it with a test.
test("given an empty array, returns -Infinity", () => {
  expect(findMax([])).toBe(-Infinity);
});

// Given an array with one number
// When passed to the max function
// Then it should return that number
test("given an array with one number, returns that number", () => {
  expect(findMax([23])).toBe(23);
});

// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall

// test("given an array with both positive and negative numbers, returns the largest", () => {
//   expect(findMax([-123, 19, 84, 10])).toBe(84);
// });

// tried to use similar test code from median.test.js
[
  { input: [-123, 19, 84, 10], expected: 84 },
  { input: [-1, 2, -3, 4, -5], expected: 4 },
].forEach(({ input, expected }) =>
  it(`given an array with both positive and negative numbers, returns the largest for [${input}]`, () => {
    expect(findMax(input)).toBe(expected);
  })
);

// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero
[
  { input: [-123, -19, -84, -10], expected: -10 },
  { input: [-1, -2, -3, -4, -5], expected: -1 },
].forEach(({ input, expected }) =>
  it(`given an array with just negative numbers, returns the closest one to zero for [${input}]`, () => {
    expect(findMax(input)).toBe(expected);
  })
);

// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number
[
  { input: [12.3, 19.01, 8.34, 1.05], expected: 19.01 },
  { input: [5.3, 138.4, 17.11], expected: 138.4 },
].forEach(({ input, expected }) =>
  it(`given an array with decimal numbers, returns the largest decimal number [${input}]`, () => {
    expect(findMax(input)).toBe(expected);
  })
);

// Given an array with non-number values
// When passed to the max function
// Then it should return the max and ignore non-numeric values
[
  { input: [-123, "hi", 0.34, 84, "adios"], expected: 84 },
  { input: [-1, "banana", -3, 0.4, "kiwi"], expected: 0.4 },
].forEach(({ input, expected }) =>
  it(`given an array with non-number values, returns the largest and ignore non-numeric values [${input}]`, () => {
    expect(findMax(input)).toBe(expected);
  })
);

// Given an array with only non-number values
// When passed to the max function
// Then it should return the least surprising value given how it behaves for all other inputs
// [
//   { input: ["0la", "hi", "adios"], expected: 84 },
//   { input: ["banana", "3x", "kiwi"], expected: 0.4 },
// ].forEach(({ input, expected }) =>
//   it(`given an array with only non-number values, returns -Infinity [${input}]`, () => {
//     expect(findMax(input)).toBe(expected);
//   })
// );

test("given an array with only non-number values, returns -Infinity", () => {
  expect(findMax(["a", "adios"])).toBe(-Infinity);
});
