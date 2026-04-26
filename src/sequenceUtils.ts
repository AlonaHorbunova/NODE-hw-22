export function generateFibonacci(limit: number): number[] {
  const sequence = [0, 1];
  while (true) {
    const next =
      (sequence[sequence.length - 1] as number) +
      (sequence[sequence.length - 2] as number);
    if (next > limit) break;
    sequence.push(next);
  }
  return sequence.filter((n) => n <= limit);
}

export function generatePrimeNumbers(limit: number): number[] {
  const primes: number[] = [];
  for (let i = 2; i <= limit; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes.push(i);
  }
  return primes;
}
