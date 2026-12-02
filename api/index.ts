// Entry fungsi serverless Vercel. Semua request /api/* diarahkan ke sini oleh vercel.json,
// lalu ditangani aplikasi Express yang sama dengan yang dipakai `npm run dev` (backend/src/app.ts).
import { app } from '../backend/src/app.js';

export default app;
