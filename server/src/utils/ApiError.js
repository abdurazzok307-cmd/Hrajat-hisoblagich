/** HTTP status kodi bilan birga tashlanadigan xato. errorHandler uni javobga aylantiradi. */
export class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}
