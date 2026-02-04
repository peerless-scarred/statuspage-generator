function validateConfig(config) {
  const errors = [];

  if (!config) {
    errors.push('Config is empty');
    return errors;
  }

  if (!config.title || typeof config.title !== 'string') {
    errors.push('Missing or invalid "title" (string required)');
  }

  if (config.services) {
    if (!Array.isArray(config.services)) {
      errors.push('"services" must be an array');
    } else {
      const validStatuses = ['operational', 'degraded', 'partial', 'major', 'maintenance'];
      config.services.forEach((s, i) => {
        if (!s.name) errors.push(`services[${i}]: missing "name"`);
        if (s.status && !validStatuses.includes(s.status.toLowerCase())) {
          errors.push(`services[${i}]: invalid status "${s.status}" (must be one of: ${validStatuses.join(', ')})`);
        }
        if (s.uptime && !Array.isArray(s.uptime)) {
          errors.push(`services[${i}]: "uptime" must be an array of 0/1 values`);
        }
      });
    }
  }

  if (config.incidents) {
    if (!Array.isArray(config.incidents)) {
      errors.push('"incidents" must be an array');
    } else {
      config.incidents.forEach((inc, i) => {
        if (!inc.title) errors.push(`incidents[${i}]: missing "title"`);
      });
    }
  }

  if (config.maintenance) {
    if (!Array.isArray(config.maintenance)) {
      errors.push('"maintenance" must be an array');
    } else {
      config.maintenance.forEach((m, i) => {
        if (!m.title) errors.push(`maintenance[${i}]: missing "title"`);
      });
    }
  }

  if (config.theme) {
    if (typeof config.theme !== 'object') {
      errors.push('"theme" must be an object');
    }
  }

  return errors;
}

module.exports = { validateConfig };
