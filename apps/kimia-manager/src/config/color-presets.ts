import { useTheme } from 'next-themes';
import { generateColorVariants } from '@core/utils/theme-utils'
import { useColorPresetName } from '@/layouts/settings/use-theme-color'

export const presetLight = {
  lighter: '#f1f1f1',
  light: '#666666',
  default: '#111111',
  dark: '#000000',
  foreground: '#ffffff',
};

export const presetDark = {
  lighter: '#222222',
  light: '#929292',
  default: '#f1f1f1',
  dark: '#ffffff',
  foreground: '#111111',
};

const colors = [
  {
    name: 'Blue',
    colors: generateColorVariants('#0064e0'),
  },
  {
    name: 'Orange',
    colors: generateColorVariants('#EC5B2F')
  },
  {
    name: 'Teal',
    colors: generateColorVariants('#0d9488')
  },
  {
    name: 'Violet',
    colors: generateColorVariants('#7c3aed')
  },
  {
    name: 'Rose',
    colors: generateColorVariants('#e11d48')
  },
  {
    name: 'Yellow',
    colors: generateColorVariants('#ca8a04')
  },
]

export const DEFAULT_PRESET_COLOR_NAME = 'Blue';

// defaults from global css line 38
export const DEFAULT_PRESET_COLORS = colors.find(c => c.name === DEFAULT_PRESET_COLOR_NAME)?.colors || generateColorVariants('#0064e0');


export const usePresets = () => {
  const { theme } = useTheme();

  return [
    ...colors,
    {
      name: 'Black',
      colors: {
        lighter: theme === 'light' ? presetLight.lighter : presetDark.lighter,
        light: theme === 'light' ? presetLight.light : presetDark.light,
        default: theme === 'light' ? presetLight.default : presetDark.default,
        dark: theme === 'light' ? presetLight.dark : presetDark.dark,
        foreground:
            theme === 'light' ? presetLight.foreground : presetDark.foreground,
      }
    }
  ];
};
