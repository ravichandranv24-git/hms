const fs = require('fs');
const path = require('path');

/**
 * Reads and parses a JSON data file.
 * @param {string} relativePath - path relative to the project root, e.g. 'data/admin/doctors.json'
 * @returns {any} parsed JSON content
 */
function readJSON(relativePath) {
  const fullPath = path.resolve(__dirname, '..', relativePath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Data file not found: ${fullPath}`);
  }
  const raw = fs.readFileSync(fullPath, 'utf-8');
  return JSON.parse(raw);
}

module.exports = { readJSON };
