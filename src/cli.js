#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');
const { buildStatusPage } = require('./builder');

const program = new Command();

program
  .name('statuspage')
  .description('Generate a status page from YAML configuration')
  .version('1.0.0');

program
  .command('build')
  .description('Build the status page HTML from a YAML config')
  .option('-c, --config <path>', 'Path to YAML config file', 'statuspage.yaml')
  .option('-o, --output <path>', 'Output HTML file path', 'dist/index.html')
  .option('-w, --watch', 'Watch config file for changes and rebuild')
  .action(async (opts) => {
    const configPath = path.resolve(opts.config);

    if (!fs.existsSync(configPath)) {
      console.error(`✗ Config file not found: ${configPath}`);
      console.error(`  Create one with: statuspage init`);
      process.exit(1);
    }

    const outputPath = path.resolve(opts.output);
    build(configPath, outputPath);

    if (opts.watch) {
      console.log(`\n👁  Watching ${opts.config} for changes…`);
      const chokidar = require('chokidar');
      chokidar.watch(configPath).on('change', () => {
        console.log(`\n🔄 Config changed, rebuilding…`);
        build(configPath, outputPath);
      });
    }
  });

program
  .command('init')
  .description('Create an example YAML config file')
  .option('-o, --output <path>', 'Output config path', 'statuspage.yaml')
  .action((opts) => {
    const examplePath = path.join(__dirname, '..', 'examples', 'example.yaml');
    const outPath = path.resolve(opts.output);

    if (fs.existsSync(outPath)) {
      console.error(`✗ ${opts.output} already exists. Remove it first or use a different name.`);
      process.exit(1);
    }

    fs.copyFileSync(examplePath, outPath);
    console.log(`✓ Created ${opts.output}`);
    console.log(`  Edit it, then run: statuspage build`);
  });

program
  .command('validate')
  .description('Validate a YAML config file')
  .option('-c, --config <path>', 'Path to YAML config file', 'statuspage.yaml')
  .action((opts) => {
    const configPath = path.resolve(opts.config);
    if (!fs.existsSync(configPath)) {
      console.error(`✗ Config file not found: ${configPath}`);
      process.exit(1);
    }

    try {
      const yaml = require('js-yaml');
      const raw = fs.readFileSync(configPath, 'utf-8');
      const config = yaml.load(raw);
      const { validateConfig } = require('./validator');
      const errors = validateConfig(config);

      if (errors.length === 0) {
        console.log(`✓ Config is valid`);
        console.log(`  Title: ${config.title}`);
        console.log(`  Services: ${(config.services || []).length}`);
        console.log(`  Incidents: ${(config.incidents || []).length}`);
      } else {
        console.error(`✗ Config has ${errors.length} error(s):`);
        errors.forEach(e => console.error(`  - ${e}`));
        process.exit(1);
      }
    } catch (e) {
      console.error(`✗ Invalid YAML: ${e.message}`);
      process.exit(1);
    }
  });

function build(configPath, outputPath) {
  try {
    const html = buildStatusPage(configPath);
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(outputPath, html);
    const size = (Buffer.byteLength(html) / 1024).toFixed(1);
    console.log(`✓ Built ${outputPath} (${size} KB)`);
  } catch (e) {
    console.error(`✗ Build failed: ${e.message}`);
    process.exit(1);
  }
}

program.parse();
