const { buildStatusPage } = require('./builder');
const { validateConfig } = require('./validator');
const { generateCSS } = require('./styles');

module.exports = { buildStatusPage, validateConfig, generateCSS };
