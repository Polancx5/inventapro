const log = (level, msg, data = '') => {
  const time = new Date().toLocaleTimeString('es-MX');
  console.log(`[${time}] ${level.toUpperCase()} - ${msg}`, data);
};

module.exports = {
  info:  (msg, data) => log('info', msg, data),
  error: (msg, data) => log('error', msg, data),
  debug: (msg, data) => log('debug', msg, data),
};
