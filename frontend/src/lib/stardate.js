export function stardate(d = new Date(), digits = 1) {
  const frac = (d - new Date(d.getFullYear(), 0, 1)) / (365.25 * 864e5);
  return ((d.getFullYear() - 1946) * 1000 + frac * 1000).toFixed(digits);
}
