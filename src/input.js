export function parseInput(input) {
  const number = Number(input);

  if (!Number.isSafeInteger(number) || number < 1) {
    return null;
  }

  return number;
}