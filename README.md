<div align="center">

<img src="client/public/favicon.svg" width="72" alt="Xarajat.uz logotipi" />

# Xarajat.uz — Xarajatlar hisoblagichi

**Daromad va xarajatlaringizni oson kuzating, grafiklar orqali tahlil qiling.**

Full-stack MERN ilova: JWT autentifikatsiya, REST API, interaktiv dashboard, tungi rejim va to'liq responsive dizayn.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)

[Demo](#) · [Imkoniyatlar](#-imkoniyatlar) · [O'rnatish](#-lokal-ishga-tushirish) · [API](#-rest-api)

</div>

---

## 📸 Skrinshotlar

| Kunduzgi rejim | Tungi rejim |
| :---: | :---: |
| ![Dashboard — kunduzgi rejim](docs/screenshots/dashboard-light.png) | ![Dashboard — tungi rejim](docs/screenshots/dashboard-dark.png) |

| Tranzaksiyalar va filtrlar | Birinchi tashrif yo'riqnomasi |
| :---: | :---: |
| ![Tranzaksiyalar](docs/screenshots/transactions.png) | ![Onboarding](docs/screenshots/onboarding.png) |

| Kirish | Telefon | Yozuv qo'shish |
| :---: | :---: | :---: |
| ![Kirish sahifasi](docs/screenshots/login.png) | ![Mobil ko'rinish](docs/screenshots/mobile.png) | ![Yozuv qo'shish](docs/screenshots/add-transaction.png) |

> Skrinshotlarni yangilash uchun `docs/screenshots/` papkasidagi fayllarni almashtiring.

---

## ✨ Imkoniyatlar

### Asosiy funksiyalar
- 🔐 **Ro'yxatdan o'tish va kirish** — JWT token + bcrypt bilan xeshlangan parollar
- ➕ **Daromad / xarajat qo'shish** — summa, kategoriya, sana, izoh
- ✏️ **Tahrirlash va o'chirish** — o'chirishdan oldin tasdiqlash oynasi
- 📊 **Dashboard** — umumiy balans, oylik daromad/xarajat, kategoriyalar bo'yicha doira grafik, oxirgi 6 oy ustunli grafigi
- 🔎 **Filtrlar** — oy, tur va kategoriya bo'yicha (URL'da saqlanadi, havolani ulashish mumkin)
- 💵 **So'm formati** — `1 250 000 so'm`
- 🌗 **Tungi / kunduzgi rejim** — tizim sozlamasiga qarab avtomatik, tanlov saqlanadi
- 🛡 **Admin panel** — foydalanuvchilar soni, faollik, ro'yxatdan o'tishlar grafigi va qidiruv. Summalar ko'rsatilmaydi: admin faqat faollikni ko'radi
- 📈 **Tashriflar statistikasi** — Vercel Web Analytics

### Foydalanuvchi tajribasi
- 🚀 Birinchi kirishda logo animatsiyali **yuklanish ekrani**
- 🧭 Birinchi tashrifda **4 qadamli yo'riqnoma** (tooltip tour), "O'tkazib yuborish" tugmasi bilan
- 🦴 Yuklanish paytida **skeleton loader**lar
- 🍞 **Toast xabarlar** — muvaffaqiyat, xato, ogohlantirish
- 🗂️ Chiroyli **bo'sh holatlar** va **"Qayta urinish"** tugmali xato holatlari
- 🎞️ Framer Motion animatsiyalari: scroll'da fade-up, sahifa o'tishlari, count-up raqamlar, ro'yxat animatsiyalari
- ✨ Glassmorphism, harakatlanuvchi gradient fon, kursorga ergashuvchi yorug'lik

### Sifat
- 📱 **Mobile-first** — 320px dan 2560px gacha; sensorli tugmalar kamida 44×44px
- ♿ **Accessibility** — klaviatura navigatsiyasi, ko'rinadigan focus, ARIA atributlari, WCAG AA kontrast, ekran o'quvchilar uchun grafik jadvallari
- 🐢 `prefers-reduced-motion` yoqilgan bo'lsa animatsiyalar o'chadi
- ⚡ Code splitting (lazy sahifalar va grafiklar), self-hosted variable shriftlar
- 🛡️ Helmet, CORS, rate limiting, ma'lumotlarni tekshirish, foydalanuvchi ma'lumotlarini izolyatsiya qilish

---

## 🛠 Texnologiyalar

| Qatlam | Texnologiyalar |
| --- | --- |
| **Frontend** | React 18, Vite 6, React Router 6, Tailwind CSS 3, Framer Motion, Recharts, Axios, Lucide ikonkalari |
| **Backend** | Node.js, Express 5, Mongoose 8, JSON Web Token, bcrypt (`bcryptjs`), Helmet, express-rate-limit |
| **Ma'lumotlar bazasi** | MongoDB (MongoDB Atlas) |
| **Deploy** | Vercel (frontend), Render (backend) |

---

## 📁 Loyiha tuzilishi

```
xarajat-hisoblagich/
├── client/                     # React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                # Axios klienti va API funksiyalari
│   │   ├── components/
│   │   │   ├── auth/           # Login/Register maketi
│   │   │   ├── dashboard/      # Balans, statistika, grafiklar
│   │   │   ├── layout/         # Header, navigatsiya, fon, splash
│   │   │   ├── onboarding/     # Birinchi tashrif yo'riqnomasi
│   │   │   ├── transactions/   # Forma, ro'yxat, filtrlar
│   │   │   └── ui/             # Modal, Field, Skeleton, EmptyState...
│   │   ├── constants/          # Kategoriyalar
│   │   ├── context/            # Auth, Theme, Toast, TransactionModal
│   │   ├── hooks/              # useAsync, useCountUp, useMediaQuery
│   │   ├── lib/                # Formatlash, animatsiya sozlamalari
│   │   ├── pages/              # Dashboard, Transactions, Login, Register
│   │   └── index.css           # Dizayn tokenlari (CSS o'zgaruvchilar)
│   ├── tailwind.config.js
│   └── vercel.json
├── server/                     # Express backend
│   └── src/
│       ├── config/             # env, MongoDB ulanishi, konstantalar
│       ├── controllers/        # Biznes mantiq
│       ├── middleware/         # auth (JWT), validate, errorHandler
│       ├── models/             # User, Transaction
│       ├── routes/             # /api/auth, /api/transactions
│       ├── scripts/seed.js     # Demo ma'lumotlar
│       ├── validators/
│       ├── app.js
│       └── server.js
├── docs/screenshots/
└── render.yaml                 # Render Blueprint
```

---

## 🚀 Lokal ishga tushirish

### Talablar
- [Node.js](https://nodejs.org) 18.18 yoki undan yangi
- MongoDB — [MongoDB Atlas](https://www.mongodb.com/atlas) (bepul) yoki lokal MongoDB

### 1. Loyihani yuklab olish va bog'liqliklarni o'rnatish

```bash
git clone https://github.com/abdurazzok307-cmd/Hrajat-hisoblagich.git
cd Hrajat-hisoblagich
npm run install:all
```

### 2. Muhit o'zgaruvchilarini sozlash

```bash
cp server/.env.example server/.env
```

`server/.env` faylini to'ldiring:

| O'zgaruvchi | Tavsif | Misol |
| --- | --- | --- |
| `MONGO_URI` | MongoDB ulanish satri | `mongodb+srv://user:pass@cluster0.xxx.mongodb.net/xarajat-hisoblagich` |
| `JWT_SECRET` | Tokenlarni imzolash kaliti (uzun, tasodifiy) | `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `PORT` | Server porti | `5000` |
| `JWT_EXPIRES_IN` | *(ixtiyoriy)* Token muddati | `7d` |
| `CLIENT_URL` | *(ixtiyoriy)* Frontend manzili, CORS uchun | `http://localhost:5173` |
| `ADMIN_EMAILS` | *(ixtiyoriy)* Admin panelga kira oladigan emaillar, vergul bilan | `you@example.com` |

### 3. Ishga tushirish

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000/api/health

Lokal ishlaganda Vite `/api` so'rovlarini avtomatik `localhost:5000` ga yo'naltiradi, shuning uchun `client/.env` kerak emas.

### 4. (Ixtiyoriy) Demo ma'lumotlar

```bash
npm run seed
```

Oxirgi 6 oy uchun namunaviy yozuvlar bilan demo hisob yaratiladi:
**Email:** `demo@example.com` · **Parol:** `demo1234`

---

## 📡 REST API

Barcha `/api/transactions` so'rovlari `Authorization: Bearer <token>` sarlavhasini talab qiladi.

| Metod | Endpoint | Tavsif |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Ro'yxatdan o'tish → `{ token, user }` |
| `POST` | `/api/auth/login` | Kirish → `{ token, user }` |
| `GET` | `/api/auth/me` | Joriy foydalanuvchi 🔒 |
| `GET` | `/api/transactions` | Yozuvlar ro'yxati 🔒 · query: `month=YYYY-MM`, `category`, `type`, `limit` |
| `POST` | `/api/transactions` | Yangi yozuv 🔒 |
| `PUT` | `/api/transactions/:id` | Yozuvni yangilash 🔒 |
| `DELETE` | `/api/transactions/:id` | Yozuvni o'chirish 🔒 |
| `GET` | `/api/transactions/stats` | Dashboard statistikasi 🔒 · query: `month=YYYY-MM` |
| `GET` | `/api/admin/overview` | Umumiy ko'rsatkichlar 🛡 |
| `GET` | `/api/admin/users` | Foydalanuvchilar ro'yxati 🛡 · query: `search`, `page` |
| `GET` | `/api/health` | Server holati |

🛡 — faqat `ADMIN_EMAILS` ro'yxatidagi foydalanuvchilar uchun; boshqalarga `404` qaytadi.

<details>
<summary><b>So'rov va javob namunalari</b></summary>

**Yozuv qo'shish**

```http
POST /api/transactions
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{
  "type": "expense",
  "amount": 1250000,
  "category": "food",
  "date": "2026-12-10",
  "note": "Bozor"
}
```

`type`: `income` | `expense`
`category`: `food` (Oziq-ovqat) | `transport` | `utilities` (Kommunal) | `entertainment` (O'yin-kulgi) | `other` (Boshqa)

**Statistika javobi**

```json
{
  "month": "2026-12",
  "balance": 28006000,
  "monthIncome": 9393000,
  "monthExpense": 3506000,
  "byCategory": [{ "category": "food", "total": 1442000, "count": 9 }],
  "monthly": [{ "month": "2026-07", "income": 8471000, "expense": 4697000 }]
}
```

**Xato javobi** — barcha xatolar bir xil formatda, o'zbek tilida:

```json
{
  "message": "Summa 0 dan katta boʻlishi kerak",
  "errors": { "amount": "Summa 0 dan katta boʻlishi kerak" }
}
```

</details>

---

## 🎨 Dizayn tizimi

Barcha ranglar `client/src/index.css` da **CSS o'zgaruvchilar** sifatida e'lon qilingan va `tailwind.config.js` orqali ulanadi. Rangni almashtirish uchun faqat o'zgaruvchini yangilang.

| Token | Kunduzgi | Tungi |
| --- | --- | --- |
| Fon | `#F6FAF9` | `#0B1215` |
| Kartochka | `#FFFFFF` | `#111C20` |
| Asosiy gradient | `#10B981 → #14B8A6 → #06B6D4` | ← bir xil |
| Daromad / Xarajat / Ogohlantirish | `#22C55E` / `#F43F5E` / `#F59E0B` | ← bir xil |

Shriftlar: **Space Grotesk** (sarlavhalar), **Inter** (matn). Ikkalasi ham variable shrift sifatida loyiha ichida joylashgan.

---

## ☁️ Deploy

| Qism | Platforma | Qo'llanma |
| --- | --- | --- |
| Ma'lumotlar bazasi | MongoDB Atlas (M0, bepul) | Cluster yarating → `MONGO_URI` oling |
| Backend | Render (Free Web Service) | Root: `server`, Build: `npm install`, Start: `npm start` |
| Frontend | Vercel (Hobby) | Root: `client`, Framework: Vite, env: `VITE_API_URL` |

Backend uchun Render'da `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production` va `CLIENT_URL=https://<sizning-loyihangiz>.vercel.app` o'rnating. Admin panel kerak bo'lsa, `ADMIN_EMAILS` ga o'z emailingizni yozing.

> ℹ️ Render'ning bepul tarifida server 15 daqiqa faolsizlikdan so'ng "uxlaydi". Birinchi so'rov ~50 soniya olishi mumkin.

---

## 📄 Litsenziya

MIT — erkin foydalaning, o'zgartiring va tarqating.
