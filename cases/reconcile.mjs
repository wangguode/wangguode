// An independent four-line reconciliation example. All amounts are cents.
import { deepStrictEqual, strictEqual } from 'node:assert';
const source = {1:250000, 2:-12550, 3:80000, 4:-80000};
const cases = [
  ['All rows', {...source}, 1237450, []],
  ['Omit debit', {1:250000, 3:80000, 4:-80000}, 1250000, ['2']],
  ['Cent error', {...source, 2:-12551}, 1237449, ['2']],
  ['Missing pair', {1:250000, 2:-12550}, 1237450, ['3','4']],
];
for (const [name, rows, expected, flagged] of cases) {
  const closing = Object.values(rows).reduce((sum, amount) => sum + amount, 1000000);
  const ids = new Set([...Object.keys(source), ...Object.keys(rows)]);
  const review = [...ids].filter(id => rows[id] !== source[id]);
  strictEqual(closing, expected);
  deepStrictEqual(review, flagged);
  console.log(name, (closing/100).toFixed(2), closing === 1237450 ? 'BALANCED' : 'MISMATCH', 'Review:', review.join(', ') || 'none');
}
