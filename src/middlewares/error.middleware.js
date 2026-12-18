import multer from 'multer';

export function notFoundHandler(_req, res) {
  res.status(404).json({ error: 'Recurso no encontrado.' });
}

// Express identifica un middleware de errores por sus 4 parámetros.
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  console.error(error);
  const status = error.status || (error instanceof multer.MulterError ? 400 : 500);
  res.status(status).json({
    error: status >= 500 ? 'Ha ocurrido un error interno. Inténtalo de nuevo.' : error.message,
  });
}
