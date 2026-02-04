const path = require('path');
const fs = require('fs');
const { buildStatusPage } = require('../src/builder');
const { validateConfig } = require('../src/validator');

let passed = 0, failed = 0;

function assert(condition, msg) {
  if (condition) { passed++; console.log(`  ✓ ${msg}`); }
  else { failed++; console.error(`  ✗ ${msg}`); }
}

console.log('Validator tests:');

assert(validateConfig(null).length > 0, 'null config returns errors');
assert(validateConfig({}).length > 0, 'empty config returns errors');
assert(validateConfig({ title: 'Test' }).length === 0, 'minimal valid config');
assert(validateConfig({ title: 'T', services: [{ name: 'API', status: 'operational' }] }).length === 0, 'valid service');
assert(validateConfig({ title: 'T', services: [{ name: 'API', status: 'bogus' }] }).length > 0, 'invalid status caught');
assert(validateConfig({ title: 'T', services: [{}] }).length > 0, 'missing service name caught');
assert(validateConfig({ title: 'T', incidents: [{ title: 'Down' }] }).length === 0, 'valid incident');
assert(validateConfig({ title: 'T', incidents: [{}] }).length > 0, 'missing incident title caught');

console.log('\nBuilder tests:');

const exampleConfig = path.join(__dirname, '..', 'examples', 'example.yaml');
const html = buildStatusPage(exampleConfig);

assert(html.includes('<!DOCTYPE html>'), 'output is HTML');
assert(html.includes('Acme Corp Status'), 'title present');
assert(html.includes('All Systems Operational') || html.includes('Degraded'), 'status banner present');
assert(html.includes('API'), 'service API listed');
assert(html.includes('Database Cluster'), 'service DB listed');
assert(html.includes('Elevated database latency'), 'active incident shown');
assert(html.includes('Email delivery delays'), 'past incident shown');
assert(html.includes('Database migration'), 'maintenance shown');
assert(html.includes('© 2026 Acme Corp'), 'footer present');
assert(html.length > 5000, `output is substantial (${html.length} chars)`);

// Write output to verify visually
const outDir = path.join(__dirname, '..', 'dist');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
fs.writeFileSync(path.join(outDir, 'test-output.html'), html);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
