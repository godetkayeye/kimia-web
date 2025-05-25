import { z } from 'zod';
import { createEnv } from '@t3-oss/env-nextjs';

// Définition du schéma pour les screenshots
const screenshotSchema = z.object({
  src: z.string(),
  sizes: z.string(),
  type: z.string(),
  label: z.string().optional()
});

// Définition du schéma pour les icônes
const iconSchema = z.object({
  src: z.string(),
  sizes: z.string(),
  type: z.string(),
  purpose: z.enum(['any', 'maskable', 'monochrome']).optional()
});

// Définition du schéma pour les raccourcis
const shortcutSchema = z.object({
  name: z.string(),
  url: z.string(),
  icons: z.array(z.object({
    src: z.string(),
    sizes: z.string(),
    type: z.string()
  }))
});

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    NEXT_PUBLIC_API_URL: z.string().default('https://localhost:8000'),
    NEXT_PUBLIC_API_ENDPOINT: z.string().default('https://localhost:8000/api'),
    SMTP_HOST: z.string().optional(),
    SMTP_PORT: z.string().optional(),
    SMTP_USER: z.string().optional(),
    SMTP_PASSWORD: z.string().optional(),
    SMTP_FROM_EMAIL: z.string().email().optional(),
  },
  client: {
    NEXT_PUBLIC_APP_NAME: z.string().optional(),
    NEXT_PUBLIC_APP_SHORT_NAME: z.string().default("Kimia"),
    NEXT_PUBLIC_APP_DESCRIPTION: z.string().optional(),
    NEXT_PUBLIC_APP_URL: z.string().optional(),
    NEXT_PUBLIC_APP_LOCALE: z.string().optional(),
    NEXT_PUBLIC_APP_COUNTRY: z.string().optional(),
    NEXT_PUBLIC_APP_BACKGROUND_COLOR: z.string().optional(),
    NEXT_PUBLIC_APP_THEME_COLOR: z.string().optional(),
    NEXT_PUBLIC_APP_DISPLAY: z.enum(['standalone', 'fullscreen', 'minimal-ui', 'browser']).optional(),
    NEXT_PUBLIC_APP_ORIENTATION: z.enum(['portrait-primary', 'landscape-primary', 'any']).optional(),
    NEXT_PUBLIC_APP_SCREENSHOTS: z.string().transform((val) => {
      try {
        const parsed = JSON.parse(val);
        return z.array(screenshotSchema).parse(parsed);
      } catch {
        return [];
      }
    }).optional(),
    NEXT_PUBLIC_APP_ICONS: z.string().transform((val) => {
      try {
        const parsed = JSON.parse(val);
        return z.array(iconSchema).parse(parsed);
      } catch {
        return [];
      }
    }).optional(),
    NEXT_PUBLIC_APP_SHORTCUTS: z.string().transform((val) => {
      try {
        const parsed = JSON.parse(val);
        return z.array(shortcutSchema).parse(parsed);
      } catch {
        return [];
      }
    }).optional(),
    NEXT_PUBLIC_GOOGLE_MAP_API_KEY: z.string().optional(),
  },
  runtimeEnv: process.env,
  skipValidation: process.env.SKIP_ENV_VALIDATION === 'true',
  emptyStringAsUndefined: true,
});

// Export des types pour TypeScript
export const manifestConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  shortName: env.NEXT_PUBLIC_APP_SHORT_NAME,
  description: env.NEXT_PUBLIC_APP_DESCRIPTION,
  backgroundColor: env.NEXT_PUBLIC_APP_BACKGROUND_COLOR || '#ffffff',
  themeColor: env.NEXT_PUBLIC_APP_THEME_COLOR || '#ffffff',
  display: env.NEXT_PUBLIC_APP_DISPLAY || 'standalone',
  orientation: env.NEXT_PUBLIC_APP_ORIENTATION || 'portrait-primary',
  scope: '/',
  startUrl: '/',
  icons: env.NEXT_PUBLIC_APP_ICONS || [
    {
      src: '/icons/icon-72x72.png',
      sizes: '72x72',
      type: 'image/png',
      purpose: 'any maskable'
    }
  ],
  shortcuts: env.NEXT_PUBLIC_APP_SHORTCUTS || [],
  screenshots: env.NEXT_PUBLIC_APP_SCREENSHOTS || [],
  locale: env.NEXT_PUBLIC_APP_LOCALE || 'fr',
  dir: 'ltr',
};