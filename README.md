# Prime Multiplication Table

A command-line application written in JavaScript that takes a positive whole
number N and generates a multiplication table using the first N prime numbers.

## Requirements

- Node.js (developed using Node.js 24)
- npm

There are no external dependencies.

## Running the application

Clone the repository and navigate to the project directory.

Run the application with the number of primes you want to generate:

```bash
npm start -- 3
```

Alternatively, you can run it directly using Node.js:

```bash
node index.js 3
```

Example output:

```text
 | 2 | 3 | 5
2 | 4 | 6 | 10
3 | 6 | 9 | 15
5 | 10 | 15 | 25
```

The input must be a whole number greater than or equal to 1.

## Running the tests

```bash
npm test
```

The tests use Node's built-in test runner.

## Approach

I used trial division to generate the prime numbers. Starting with 2, the
algorithm checks odd numbers against previously found primes up to the
square root of the number being checked.

I chose this approach because it is straightforward to implement and allows
me to generate exactly the number of primes requested without having to
determine an upper bound beforehand.

## What went well

I'm pleased with how the prime generation and multiplication table are
separated. The table can be built from any list of numbers, which makes
it possible to change the prime generation algorithm independently.

I'm also happy with the test coverage, particularly the tests for larger
inputs and perfect squares. The larger inputs help verify that the
algorithm continues to produce correct results as the input increases,
while the perfect squares test the boundary of the square root optimisation.

## Future improvements

- Improve the alignment of the table columns for larger numbers.
- Add an option to export the multiplication table to a CSV file so
  larger tables can be viewed in a spreadsheet.