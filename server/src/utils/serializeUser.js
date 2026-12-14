import { env } from '../config/env.js';

export const isAdmin = (user) => Boolean(user?.email) && env.adminEmails.includes(user.email);

/** Foydalanuvchini klientga yuborish uchun: parolsiz, admin belgisi bilan */
export const serializeUser = (user) => ({ ...user.toJSON(), isAdmin: isAdmin(user) });
