const ok = (res, data, msg = 'OK', code = 200) =>
  res.status(code).json({ success: true, message: msg, data });

const fail = (res, msg = 'Error interno', code = 500) =>
  res.status(code).json({ success: false, message: msg });

module.exports = { ok, fail };
