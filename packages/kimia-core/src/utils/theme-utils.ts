import { updateThemeColor } from './update-theme-color';
import { hexToRGB } from './hex-to-rgb';

export type ThemeMode = 'light' | 'dark' | 'system';

export type ThemeNavMode = 'default' | 'themed';

/**
 * Interface pour les couleurs du thème
 */
export interface ThemeColors {
  primaryColor: string;
  primaryLighter?: string;
  primaryLight?: string;
  primaryDark?: string;
  foregroundColor?: string;
  fontFamily?: string;
  mode?: ThemeMode;
  navMode?: ThemeNavMode;
}

/**
 * Ajuste la luminosité d'une couleur hexadécimale
 * @param hex Couleur hexadécimale (ex: #EC5B2F)
 * @param percent Pourcentage d'ajustement (-100 à 100)
 * @returns Couleur hexadécimale ajustée
 */
export function adjustColorBrightness(hex: string, percent: number): string {
  // Vérifier si la couleur est au format hexadécimal valide
  if (!hex || !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex)) {
    return hex;
  }

  // Convertir hex en RGB
  let r = parseInt(hex.substring(1, 3), 16);
  let g = parseInt(hex.substring(3, 5), 16);
  let b = parseInt(hex.substring(5, 7), 16);

  // Ajuster la luminosité
  r = Math.max(0, Math.min(255, r + Math.round(r * percent / 100)));
  g = Math.max(0, Math.min(255, g + Math.round(g * percent / 100)));
  b = Math.max(0, Math.min(255, b + Math.round(b * percent / 100)));

  // Convertir RGB en hex
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

/**
 * Ajoute une transparence à une couleur hexadécimale
 * @param hex Couleur hexadécimale (ex: #EC5B2F)
 * @param alpha Valeur alpha (0 à 1)
 * @returns Couleur RGBA
 */
export function addAlphaToColor(hex: string, alpha: number): string {
  if (!hex || !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex)) {
    return hex;
  }
  
  const rgb = hexToRGB(hex);
  return `rgba(${rgb}, ${alpha})`;
}

/**
 * Génère les variantes de couleur à partir d'une couleur primaire
 * @param primaryColor Couleur primaire hexadécimale
 * @returns Objet contenant toutes les variantes de couleur
 */
export function generateColorVariants(primaryColor: string): ThemeColors {
  if (!primaryColor) {
    return { primaryColor: '#EC5B2F' };
  }

  return {
    primaryColor,
    primaryLighter: adjustColorBrightness(primaryColor, 30),
    primaryLight: adjustColorBrightness(primaryColor, 15),
    primaryDark: adjustColorBrightness(primaryColor, -20),
    foregroundColor: isLightColor(primaryColor) ? '#000000' : '#FFFFFF'
  };
}

/**
 * Détermine si une couleur est claire ou foncée
 * @param hex Couleur hexadécimale
 * @returns true si la couleur est claire, false sinon
 */
export function isLightColor(hex: string): boolean {
  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);
  
  // Formule de luminosité perçue (percieved brightness)
  // https://www.w3.org/TR/AERT/#color-contrast
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  
  return brightness > 128;
}

/**
 * Applique un thème à l'application
 * @param theme Objet contenant les couleurs du thème
 */
export function applyTheme(theme: ThemeColors): void {
  if (!theme || !theme.primaryColor) {
    return;
  }

  // Générer les variantes manquantes
  const completeTheme = {
    ...generateColorVariants(theme.primaryColor),
    ...theme
  };

  // Appliquer les couleurs via updateThemeColor
  updateThemeColor(
    completeTheme.primaryLighter || '',
    completeTheme.primaryLight || '',
    completeTheme.primaryColor,
    completeTheme.primaryDark || '',
    completeTheme.foregroundColor || ''
  );

  // Appliquer d'autres styles si nécessaire
  const root = document.documentElement;
  if (completeTheme.fontFamily) {
    root.style.setProperty('--font-family', completeTheme.fontFamily);
  }
}

/**
 * Génère un thème aléatoire
 * @returns Objet contenant un thème avec des couleurs aléatoires
 */
export function generateRandomTheme(): ThemeColors {
  // Générer une couleur hexadécimale aléatoire
  const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  
  return generateColorVariants(randomColor);
}

/**
 * Convertit un thème en CSS variables
 * @param theme Objet contenant les couleurs du thème
 * @returns Objet contenant les variables CSS
 */
export function themeToCSS(theme: ThemeColors): Record<string, string> {
  const completeTheme = {
    ...generateColorVariants(theme.primaryColor),
    ...theme
  };

  return {
    '--primary-lighter': hexToRGB(completeTheme.primaryLighter || ''),
    '--primary-light': hexToRGB(completeTheme.primaryLight || ''),
    '--primary-default': hexToRGB(completeTheme.primaryColor),
    '--primary-dark': hexToRGB(completeTheme.primaryDark || ''),
    '--primary-foreground': hexToRGB(completeTheme.foregroundColor || ''),
    '--font-family': completeTheme.fontFamily || 'Inter, sans-serif'
  };
}