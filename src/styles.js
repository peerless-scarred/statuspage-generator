function generateCSS(theme = {}) {
  const {
    primary = '#10b981',
    background = '#0f172a',
    surface = '#1e293b',
    text = '#f1f5f9',
    textSecondary = '#94a3b8',
    border = '#334155',
    font = "'Inter', system-ui, sans-serif",
    radius = '8px'
  } = theme;

  return `
    :root {
      --primary: ${primary};
      --bg: ${background};
      --surface: ${surface};
      --text: ${text};
      --text-2: ${textSecondary};
      --border: ${border};
      --radius: ${radius};
      --green: #4ade80;
      --yellow: #fbbf24;
      --orange: #fb923c;
      --red: #f87171;
      --blue: #60a5fa;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: ${font};
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      min-height: 100vh;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    /* Header */
    .header {
      text-align: center;
      margin-bottom: 32px;
    }
    .header .logo {
      width: 48px;
      height: 48px;
      margin-bottom: 12px;
    }
    .header h1 {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.5px;
    }
    .header .subtitle {
      color: var(--text-2);
      font-size: 15px;
      margin-top: 6px;
    }

    /* Status Banner */
    .status-banner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 16px 24px;
      border-radius: var(--radius);
      margin-bottom: 32px;
      font-weight: 600;
      font-size: 15px;
    }
    .status-banner--operational { background: rgba(74,222,128,0.12); color: var(--green); border: 1px solid rgba(74,222,128,0.25); }
    .status-banner--degraded { background: rgba(251,191,36,0.12); color: var(--yellow); border: 1px solid rgba(251,191,36,0.25); }
    .status-banner--partial { background: rgba(251,146,60,0.12); color: var(--orange); border: 1px solid rgba(251,146,60,0.25); }
    .status-banner--major { background: rgba(248,113,113,0.12); color: var(--red); border: 1px solid rgba(248,113,113,0.25); }
    .status-banner--maintenance { background: rgba(96,165,250,0.12); color: var(--blue); border: 1px solid rgba(96,165,250,0.25); }
    .status-icon { font-size: 20px; }

    /* Sections */
    section { margin-bottom: 32px; }
    section h2 {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-2);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 12px;
    }

    /* Services */
    .service-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      margin-bottom: 8px;
      transition: border-color 0.2s;
    }
    .service-row:hover { border-color: var(--primary); }
    .service-info { flex: 1; }
    .service-name { font-weight: 600; font-size: 14px; display: block; }
    .service-desc { font-size: 12px; color: var(--text-2); }

    .service-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .service-status--operational .status-dot { background: var(--green); }
    .service-status--operational { color: var(--green); }
    .service-status--degraded .status-dot { background: var(--yellow); }
    .service-status--degraded { color: var(--yellow); }
    .service-status--partial .status-dot { background: var(--orange); }
    .service-status--partial { color: var(--orange); }
    .service-status--major .status-dot { background: var(--red); }
    .service-status--major { color: var(--red); }
    .service-status--maintenance .status-dot { background: var(--blue); }
    .service-status--maintenance { color: var(--blue); }

    /* Uptime Bar */
    .uptime-bar {
      display: flex;
      gap: 1px;
      margin: 0 16px;
      flex-shrink: 0;
    }
    .uptime-day {
      width: 3px;
      height: 24px;
      border-radius: 1px;
    }
    .uptime-day--up { background: var(--green); }
    .uptime-day--down { background: var(--red); }
    .uptime-day--degraded { background: var(--yellow); }
    .uptime-pct {
      font-size: 12px;
      color: var(--text-2);
      font-weight: 600;
      margin-right: 16px;
      white-space: nowrap;
    }

    /* Incidents */
    .incident {
      padding: 16px 20px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      margin-bottom: 8px;
    }
    .incident--major { border-left: 3px solid var(--red); }
    .incident--minor { border-left: 3px solid var(--yellow); }
    .incident--critical { border-left: 3px solid var(--red); }
    .incident-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }
    .incident-title { font-weight: 600; font-size: 14px; }
    .incident-date { font-size: 12px; color: var(--text-2); }
    .incident-desc { font-size: 13px; color: var(--text-2); }

    .incident-updates { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); }
    .update { margin-bottom: 10px; }
    .update-status {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      padding: 2px 8px;
      border-radius: 4px;
      margin-right: 8px;
    }
    .update-status--investigating { background: rgba(251,191,36,0.15); color: var(--yellow); }
    .update-status--identified { background: rgba(251,146,60,0.15); color: var(--orange); }
    .update-status--monitoring { background: rgba(96,165,250,0.15); color: var(--blue); }
    .update-status--resolved { background: rgba(74,222,128,0.15); color: var(--green); }
    .update-time { font-size: 11px; color: var(--text-2); }
    .update-msg { font-size: 13px; color: var(--text-2); margin-top: 4px; }

    /* Maintenance */
    .maint-card {
      padding: 16px 20px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-left: 3px solid var(--blue);
      border-radius: var(--radius);
      margin-bottom: 8px;
    }
    .maint-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 6px;
    }
    .maint-title { font-weight: 600; font-size: 14px; }
    .maint-date { font-size: 12px; color: var(--text-2); }
    .maint-desc { font-size: 13px; color: var(--text-2); }
    .maint-affected { font-size: 12px; color: var(--blue); margin-top: 6px; }

    .incidents--past { opacity: 0.7; }

    /* Footer */
    .footer {
      text-align: center;
      padding-top: 24px;
      border-top: 1px solid var(--border);
      color: var(--text-2);
      font-size: 13px;
    }
    .footer-links { margin: 8px 0; }
    .footer-links a { color: var(--primary); text-decoration: none; }
    .footer-links a:hover { text-decoration: underline; }
    .generated { font-size: 11px; color: var(--text-2); opacity: 0.6; margin-top: 8px; }

    /* Responsive */
    @media (max-width: 600px) {
      .container { padding: 20px 12px; }
      .service-row { flex-wrap: wrap; gap: 8px; }
      .uptime-bar { display: none; }
      .uptime-pct { display: none; }
    }
  `;
}

module.exports = { generateCSS };
