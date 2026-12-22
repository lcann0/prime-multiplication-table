import { generatePrimes } from './src/primes.js';
import { buildTable } from './src/table.js';

const n = Number(process.argv[2]);

if (!Number.isSafeInteger(n) || n < 1) {
  console.error('Please enter a positive whole number.');
  process.exit(1);
}

const primes = generatePrimes(n);
const table = buildTable(primes);

for (const row of table) {
  console.log(row.join(' | '));
}