const fs = require('fs');
const yaml = require('js-yaml');
const path = require('path');
const { validateConfig } = require('./validator');
const { generateCSS } = require('./styles');

function buildStatusPage(configPath) {
  const raw = fs.readFileSync(configPath, 'utf-8');
  const config = yaml.load(raw);

  const errors = validateConfig(config);
  if (errors.length > 0) {
    throw new Error(`Config validation failed:\n  ${errors.join('\n  ')}`);
  }

  return renderHTML(config);
}

function renderHTML(config) {
  const {
    title = 'Status Page',
    description = '',
    logo = '',
    url = '',
    theme = {},
    services = [],
    incidents = [],
    maintenance = [],
    footer = {}
  } = config;

  const overallStatus = getOverallStatus(services);
  const css = generateCSS(theme);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>${css}</style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <header class="header">
      ${logo ? `<img src="${esc(logo)}" alt="${esc(title)}" class="logo">` : ''}
      <h1>${esc(title)}</h1>
      ${description ? `<p class="subtitle">${esc(description)}</p>` : ''}
    </header>

    <!-- Overall Status Banner -->
    <div class="status-banner status-banner--${overallStatus.level}">
      <span class="status-icon">${overallStatus.icon}</span>
      <span class="status-text">${overallStatus.message}</span>
    </div>

    <!-- Services -->
    <section class="services">
      <h2>Services</h2>
      ${services.map(renderService).join('\n')}
    </section>

    ${renderActiveIncidents(incidents)}
    ${renderMaintenance(maintenance)}
    ${renderPastIncidents(incidents)}

    <!-- Footer -->
    <footer class="footer">
      <p>${esc(footer.text || `© ${new Date().getFullYear()} ${title}`)}</p>
      ${footer.links ? renderFooterLinks(footer.links) : ''}
      <p class="generated">Last updated: ${new Date().toISOString().replace('T', ' ').slice(0, 19)} UTC</p>
    </footer>
  </div>
</body>
</html>`;
}

function renderService(service) {
  const status = (service.status || 'operational').toLowerCase();
  const statusMap = {
    operational: { label: 'Operational', cls: 'operational' },
    degraded: { label: 'Degraded Performance', cls: 'degraded' },
    partial: { label: 'Partial Outage', cls: 'partial' },
    major: { label: 'Major Outage', cls: 'major' },
    maintenance: { label: 'Under Maintenance', cls: 'maintenance' }
  };
  const s = statusMap[status] || statusMap.operational;

  const uptimeBar = service.uptime
    ? `<div class="uptime-bar">${renderUptimeBar(service.uptime)}</div>
       <div class="uptime-pct">${service.uptime_pct || ''}${service.uptime_pct ? '%' : ''}</div>`
    : '';

  return `
    <div class="service-row">
      <div class="service-info">
        <span class="service-name">${esc(service.name)}</span>
        ${service.description ? `<span class="service-desc">${esc(service.description)}</span>` : ''}
      </div>
      ${uptimeBar}
      <div class="service-status service-status--${s.cls}">
        <span class="status-dot"></span>
        ${s.label}
      </div>
    </div>`;
}

function renderUptimeBar(days) {
  if (!Array.isArray(days)) return '';
  return days.map(d => {
    const cls = d === 1 ? 'up' : d === 0 ? 'down' : 'degraded';
    return `<div class="uptime-day uptime-day--${cls}" title="${cls}"></div>`;
  }).join('');
}

function renderActiveIncidents(incidents) {
  const active = (incidents || []).filter(i => !i.resolved);
  if (active.length === 0) return '';

  return `
    <section class="incidents">
      <h2>Active Incidents</h2>
      ${active.map(renderIncident).join('\n')}
    </section>`;
}

function renderPastIncidents(incidents) {
  const past = (incidents || []).filter(i => i.resolved).slice(0, 10);
  if (past.length === 0) return '';

  return `
    <section class="incidents incidents--past">
      <h2>Past Incidents</h2>
      ${past.map(renderIncident).join('\n')}
    </section>`;
}

function renderIncident(incident) {
  const severity = incident.severity || 'minor';
  return `
    <div class="incident incident--${severity}">
      <div class="incident-header">
        <span class="incident-title">${esc(incident.title)}</span>
        <span class="incident-date">${esc(incident.date || '')}</span>
      </div>
      ${incident.description ? `<p class="incident-desc">${esc(incident.description)}</p>` : ''}
      ${incident.updates ? renderUpdates(incident.updates) : ''}
    </div>`;
}

function renderUpdates(updates) {
  return `
    <div class="incident-updates">
      ${updates.map(u => `
        <div class="update">
          <span class="update-status update-status--${(u.status || '').toLowerCase()}">${esc(u.status || '')}</span>
          <span class="update-time">${esc(u.time || '')}</span>
          <p class="update-msg">${esc(u.message)}</p>
        </div>
      `).join('')}
    </div>`;
}

function renderMaintenance(maintenance) {
  const upcoming = (maintenance || []).filter(m => !m.completed);
  if (upcoming.length === 0) return '';

  return `
    <section class="maintenance">
      <h2>Scheduled Maintenance</h2>
      ${upcoming.map(m => `
        <div class="maint-card">
          <div class="maint-header">
            <span class="maint-title">${esc(m.title)}</span>
            <span class="maint-date">${esc(m.date || '')}</span>
          </div>
          ${m.description ? `<p class="maint-desc">${esc(m.description)}</p>` : ''}
          ${m.affected ? `<p class="maint-affected">Affected: ${esc(m.affected.join(', '))}</p>` : ''}
        </div>
      `).join('\n')}
    </section>`;
}

function renderFooterLinks(links) {
  return `<div class="footer-links">${links.map(l =>
    `<a href="${esc(l.url)}" target="_blank">${esc(l.label)}</a>`
  ).join(' · ')}</div>`;
}

function getOverallStatus(services) {
  const statuses = services.map(s => (s.status || 'operational').toLowerCase());
  if (statuses.includes('major')) return { level: 'major', icon: '🔴', message: 'Major System Outage' };
  if (statuses.includes('partial')) return { level: 'partial', icon: '🟠', message: 'Partial System Outage' };
  if (statuses.includes('degraded')) return { level: 'degraded', icon: '🟡', message: 'Degraded Performance' };
  if (statuses.includes('maintenance')) return { level: 'maintenance', icon: '🔵', message: 'Scheduled Maintenance' };
  return { level: 'operational', icon: '🟢', message: 'All Systems Operational' };
}

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = { buildStatusPage };
