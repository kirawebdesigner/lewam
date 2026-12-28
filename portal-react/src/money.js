export const money = (n) =>
  'ETB ' + (n / 100).toLocaleString('en', { minimumFractionDigits: 2 });
