const path = require('path');

module.exports = {
  PORT: process.env.PORT || 2625,
  DATA_DIR: process.env.DATA_DIR || path.join(__dirname, '..', 'data'),
  BASE_URL: process.env.BASE_URL || '',
  DEMO_TOKEN: process.env.DEMO_TOKEN || '',
};
