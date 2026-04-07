export const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export const titleCase = (value) =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
