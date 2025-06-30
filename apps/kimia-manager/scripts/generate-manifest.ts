#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { config } from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Charger les variables d'environnement de tous les fichiers .env pertinents
const envFiles = [
  path.resolve(__dirname, '../.env'),
  path.resolve(__dirname, '../.env.local'),
  path.resolve(__dirname, '../.env.development'),
  path.resolve(__dirname, '../.env.development.local'),
];

envFiles.forEach(file => {
  if (fs.existsSync(file)) {
    config({ path: file, override: true });
  }
});

// Importer manifestConfig après avoir chargé toutes les variables d'environnement
import { manifestConfig } from '../src/env.mjs';

const generateManifest = () => {
  // Afficher les variables d'environnement pour le débogage
  console.log('Environment variables loaded:', {
    APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    APP_DESCRIPTION: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
    APP_BACKGROUND_COLOR: process.env.NEXT_PUBLIC_APP_BACKGROUND_COLOR,
    APP_THEME_COLOR: process.env.NEXT_PUBLIC_APP_THEME_COLOR,
  });

  const manifest = {
    name: process.env.NEXT_PUBLIC_APP_NAME || manifestConfig.name,
    short_name: process.env.NEXT_PUBLIC_APP_SHORT_NAME || manifestConfig.shortName,
    description: process.env.NEXT_PUBLIC_APP_DESCRIPTION || manifestConfig.description,
    start_url: manifestConfig.startUrl,
    scope: manifestConfig.scope,
    display: process.env.NEXT_PUBLIC_APP_DISPLAY || manifestConfig.display,
    background_color: process.env.NEXT_PUBLIC_APP_BACKGROUND_COLOR || manifestConfig.backgroundColor,
    theme_color: process.env.NEXT_PUBLIC_APP_THEME_COLOR || manifestConfig.themeColor,
    orientation: process.env.NEXT_PUBLIC_APP_ORIENTATION || manifestConfig.orientation,
    icons: manifestConfig.icons,
    shortcuts: manifestConfig.shortcuts,
    screenshots: manifestConfig.screenshots,
    related_applications: [],
    prefer_related_applications: false,
    categories: ["business", "productivity"],
    lang: process.env.NEXT_PUBLIC_APP_LOCALE || manifestConfig.locale,
    dir: manifestConfig.dir
  };

  const manifestPath = path.join(process.cwd(), 'public', 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log('✅ Manifest generated successfully!');
};

generateManifest();