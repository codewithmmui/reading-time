#!/usr/bin/env node
function transform(text) { return Math.max(1, Math.ceil((text.trim() ? text.trim().split(/\s+/).length : 0) / 200)); }
if (require.main === module) {
  const text = process.argv.slice(2).join(' ');
  if (!text) { console.error('Usage: node index.js <text>'); process.exit(1); }
  console.log(transform(text));
}
module.exports = { transform };
