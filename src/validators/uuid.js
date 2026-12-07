const { BaseValidator } = require('../core/BaseValidator');
const { safeRegexTestSync } = require('../utils/safeRegex');

// Versions 1-8, either case. The version digit is 1-8 and the variant
// digit is 8, 9, a or b.
const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const uuid = (value) => {
  return new BaseValidator(value)
    .required('UUID is required')
    .custom((val) => {
      // required() already reports a missing value; don't add a second
      // 'Invalid UUID format' error for the same empty field.
      if (val === null || val === undefined || val === '') {
        return true;
      }
      return safeRegexTestSync(uuidRegex, String(val)) || 'Invalid UUID format';
    });
};

module.exports = { uuid };
