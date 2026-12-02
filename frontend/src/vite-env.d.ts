/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 'off' mematikan SSE realtime (diisi otomatis saat build di Vercel, lihat vite.config.ts). */
  readonly VITE_REALTIME?: string;
}
