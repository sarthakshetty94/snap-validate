const { BaseValidator } = require('../core/BaseValidator');

const email = (value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return new BaseValidator(value)
    .transform((v) => (typeof v === 'string' ? v.trim().toLowerCase() : v))
    .required('Email is required')
    .pattern(emailRegex, 'Invalid email format')
    .custom((val) => {
      // required() already reports a missing value; don't add a second
      // 'Invalid email format' error for the same empty field.
      if (val === null || val === undefined || val === '') {
        return true;
      }
      const str = String(val);
      // Reject dots mail servers reject: two in a row, at the start,
      // or right before/after the '@'. Plain string checks are easier
      // to read than a bigger regex and can't cause slow-regex problems.
      return (
        !str.includes('..') &&
        !str.startsWith('.') &&
        !str.includes('.@') &&
        !str.includes('@.')
      );
    }, 'Invalid email format');
};

module.exports = { email };
