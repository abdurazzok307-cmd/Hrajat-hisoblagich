import { ApiError } from '../utils/ApiError.js';

/** req.body ni berilgan validator bilan tekshiradi; xato bo'lsa 400 qaytaradi. */
export const validate = (validator) => (req, _res, next) => {
  const errors = validator(req.body);
  const messages = Object.values(errors);
  if (messages.length) throw new ApiError(400, messages[0], errors);
  next();
};
