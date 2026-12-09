'use strict';
// Set to the tested Payhip product URL. Null disables selling and leaves the page a private preview.
const PAYHIP_PRODUCT_URL = 'https://payhip.com/b/LFgEn';
const quoteCalculator = (hours, rate, bufferPercent, costs, feePercent) => {
  const values = [hours, rate, bufferPercent, costs, feePercent];
  if (values.some(n => !Number.isFinite(n) || n < 0) || feePercent >= 100) return null;
  const bufferedHours = hours * (1 + bufferPercent / 100);
  const minimum = (bufferedHours * rate + costs) / (1 - feePercent / 100);
  return { bufferedHours, quote: Math.ceil(minimum - 1e-8) };
};
const checkout = value => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'payhip.com' &&
      !url.username && !url.password && !url.port && !url.search && !url.hash &&
      /^\/b\/[A-Za-z0-9]+\/?$/.test(url.pathname) ? url.href : null;
  } catch { return null; }
};
if (typeof module !== 'undefined') module.exports = { quoteCalculator, checkout };
if (typeof document !== 'undefined') {
  const form = document.getElementById('calc');
  const output = document.getElementById('result');
  const hoursOutput = document.getElementById('hours-output');
  const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const decimal = new Intl.NumberFormat('en-IE', { maximumFractionDigits: 2 });
  const render = () => {
    const values = ['hours','rate','buffer','costs','fee'].map(id => document.getElementById(id).valueAsNumber);
    const result = form.checkValidity() ? quoteCalculator(...values) : null;
    output.textContent = result ? euro.format(result.quote) : '—';
    hoursOutput.textContent = result ? decimal.format(result.bufferedHours) + ' estimated hours with buffer' : 'Enter a value in each field. Payment fee must be below 100%.';
  };
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', render);
  form.addEventListener('reset', () => setTimeout(render, 0));
  render();
  const url = checkout(PAYHIP_PRODUCT_URL);
  if (url) {
    const link = document.getElementById('buy');
    link.href = url;
    link.hidden = false;
    document.getElementById('store-status').hidden = true;
  }
}
