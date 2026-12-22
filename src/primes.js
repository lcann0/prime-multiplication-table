export function generatePrimes(n) {
  const primes = [2];
  let candidate = 3;

  while (primes.length < n) {
    let isPrime = true;

    // Only check divisors up to the square root of the candidate
    for (const prime of primes) {
      if (prime * prime > candidate) {
        break;
      }

      if (candidate % prime === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      primes.push(candidate);
    }

    candidate += 2;
  }

  return primes;
}