export function summary(data) {
  const totals = {};
  let grandtotals = 0;

  for (const row of data) {
    totals[row.item] = (totals[row.item] ?? 0) + row.price;
    grandtotals += row.price;
  }

  const lines = [
    "SUMMARY REPORT",
    ...Object.entries(totals).map(([item, sum]) => `${item}: ${sum}`),
    `Total: ${grandtotals}`,
  ];

  return lines.join("\n");
}
