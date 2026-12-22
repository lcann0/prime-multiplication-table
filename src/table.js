export function buildTable(numbers) {
  const table = [['', ...numbers]];

  for (const rowNumber of numbers) {
    const row = [rowNumber];

    for (const columnNumber of numbers) {
      row.push(rowNumber * columnNumber);
    }

    table.push(row);
  }

  return table;
}