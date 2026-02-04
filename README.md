# 📊 StatusPage Generator

A CLI tool that generates beautiful, self-contained status page HTML from a simple YAML configuration file. No server required — just deploy the HTML anywhere.

![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Features

- **YAML-driven** — Define services, incidents, and maintenance in a single config file
- **Self-contained output** — Single HTML file with embedded CSS, no external dependencies
- **Dark theme** — Modern, clean design out of the box
- **Customizable theme** — Colors, fonts, border radius via YAML
- **Uptime bars** — 30-day visual uptime history per service
- **Incident timeline** — Active & past incidents with status updates
- **Maintenance schedules** — Upcoming maintenance windows
- **Responsive** — Looks great on mobile and desktop
- **Watch mode** — Auto-rebuild on config changes
- **Validation** — Config validation with clear error messages
- **Zero runtime** — Static HTML, deploy to S3/Netlify/GitHub Pages/anywhere

## Quick Start

```bash
# Install dependencies
npm install

# Create example config
node src/cli.js init

# Edit statuspage.yaml to match your services

# Build the status page
node src/cli.js build

# Output: dist/index.html
```

## Installation (Global)

```bash
npm install -g .
statuspage init
statuspage build
```

## CLI Commands

```
statuspage build [options]     Build HTML from YAML config
  -c, --config <path>          Config file (default: statuspage.yaml)
  -o, --output <path>          Output file (default: dist/index.html)
  -w, --watch                  Watch for changes and rebuild

statuspage init [options]      Create example config
  -o, --output <path>          Output path (default: statuspage.yaml)

statuspage validate [options]  Validate config file
  -c, --config <path>          Config file (default: statuspage.yaml)
```

## YAML Config Structure

```yaml
title: "My Service Status"
description: "Real-time status for all services"
logo: "https://example.com/logo.png"  # optional

theme:
  primary: "#10b981"
  background: "#0f172a"
  surface: "#1e293b"
  text: "#f1f5f9"

services:
  - name: "API"
    description: "REST endpoints"
    status: operational          # operational|degraded|partial|major|maintenance
    uptime: [1,1,1,1,0,1,1...]  # 30 days: 1=up, 0=down, 0.5=degraded
    uptime_pct: 99.9

incidents:
  - title: "API latency spike"
    date: "2026-02-01"
    severity: minor              # minor|major|critical
    resolved: false
    updates:
      - status: Investigating
        time: "2026-02-01 14:00 UTC"
        message: "Looking into it"

maintenance:
  - title: "DB upgrade"
    date: "2026-02-10 02:00 UTC"
    affected: ["API", "Database"]

footer:
  text: "© 2026 My Company"
  links:
    - label: Support
      url: https://support.example.com
```

## Service Statuses

| Status | Color | Description |
|--------|-------|-------------|
| `operational` | 🟢 Green | Service is fully operational |
| `degraded` | 🟡 Yellow | Performance issues |
| `partial` | 🟠 Orange | Partial outage |
| `major` | 🔴 Red | Major outage |
| `maintenance` | 🔵 Blue | Under maintenance |

## Deployment

The output is a single HTML file. Deploy it anywhere:

```bash
# GitHub Pages
cp dist/index.html docs/index.html && git push

# Netlify
netlify deploy --prod --dir=dist

# S3
aws s3 cp dist/index.html s3://status.example.com/index.html

# Any static host
scp dist/index.html server:/var/www/status/
```

## Programmatic Usage

```javascript
const { buildStatusPage, validateConfig } = require('statuspage-generator');

// Build from config file
const html = buildStatusPage('statuspage.yaml');

// Validate config object
const errors = validateConfig(myConfig);
```

## License

MIT
