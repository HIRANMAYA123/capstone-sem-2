/**
 * Generate a unique ID using timestamp + random suffix.
 * @returns {string}
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Format a number as Indian Rupees currency string.
 * @param {number} amount
 * @returns {string}  e.g. "₹1,234.56"
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));
}

/**
 * Format an ISO date string to a human-readable format.
 * @param {string} dateStr  e.g. "2024-04-30"
 * @returns {string}  e.g. "30 Apr 2024"
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Validate the Add Transaction form fields.
 * @param {{ title: string, amount: string, type: string, date: string }} fields
 * @returns {{ isValid: boolean, errors: object }}
 */
export function validateTransaction({ title, amount, type, date }) {
  const errors = {};

  if (!title.trim()) {
    errors.title = 'Title is required.';
  } else if (title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters.';
  }

  if (!amount) {
    errors.amount = 'Amount is required.';
  } else if (isNaN(amount) || Number(amount) <= 0) {
    errors.amount = 'Amount must be a positive number.';
  }

  if (!type) {
    errors.type = 'Please select a type.';
  }

  if (!date) {
    errors.date = 'Date is required.';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
