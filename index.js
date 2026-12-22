import { generatePrimes } from './src/primes.js';
import { buildTable } from './src/table.js';
import { parseInput } from './src/input.js';

const n = parseInput(process.argv[2]);

if (n === null) {
  console.error('Please enter a positive whole number.');
  process.exit(1);
}

const primes = generatePrimes(n);
const table = buildTable(primes);

for (const row of table) {
  console.log(row.join(' | '));
}