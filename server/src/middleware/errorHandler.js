import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export function notFound(req, _res, next) {
  next(new ApiError(404, `Manzil topilmadi: ${req.method} ${req.originalUrl}`));
}

// Express xato middleware'i 4 ta argumentni talab qiladi
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  let status = err.statusCode || 500;
  let message = err.message || 'Serverda kutilmagan xatolik';
  let details = err.details;

  if (err instanceof mongoose.Error.ValidationError) {
    status = 400;
    details = Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message]));
    message = Object.values(details)[0];
  } else if (err instanceof mongoose.Error.CastError) {
    status = 400;
    message = 'Notoʻgʻri identifikator';
  } else if (err?.code === 11000) {
    status = 409;
    message = 'Bu email bilan allaqachon roʻyxatdan oʻtilgan';
  } else if (err?.type === 'entity.parse.failed') {
    status = 400;
    message = 'Soʻrov tanasi notoʻgʻri JSON';
  }

  if (status >= 500) {
    console.error(err);
    if (env.isProd && !(err instanceof ApiError)) message = 'Serverda kutilmagan xatolik';
  }

  res.status(status).json({ message, ...(details && { errors: details }) });
}
