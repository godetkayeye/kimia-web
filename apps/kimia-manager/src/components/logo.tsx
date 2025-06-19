import cn from '@core/utils/class-names'
import currentOrganization from '@core/services/organization'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import logoAcoriss from '@public/img/logo-acoriss.png'
import { ThemeMode, ThemeNavMode } from '@core/utils/theme-utils'
import { DEFAULT_PRESET_COLORS } from '@config/color-presets'
import { useLayout } from '@/layouts/use-layout'
import { LAYOUT_OPTIONS } from '@core/config/enums'
import { useColorPresets } from '@/layouts/settings/use-theme-color'

export interface LogoProps {
    iconOnly?: boolean;
    className?: string;
    mode?: ThemeMode;
    navMode?: ThemeNavMode;
    style?: React.CSSProperties;
    logoWidth?: number;
    logoHeight?: number; // Ajout d'une prop pour la hauteur
    color?: string;
    imgClass?: string;
    priority?: boolean;
}

const Logo = (
    {
        iconOnly = false,
        mode,
        className,
        navMode = 'themed',
        style,
        logoWidth = 150,
        logoHeight,
        color,
        imgClass,
        priority,
    }: LogoProps) => {
    const appShortName = process.env.NEXT_PUBLIC_APP_SHORT_NAME
    const { resolvedTheme } = useTheme()
    const { colorPresets } = useColorPresets()
    const { layout } = useLayout()

    // Déterminer le navMode à partir du layout si non fourni
    const resolvedNavMode = navMode ||
        (layout === LAYOUT_OPTIONS.LITHIUM ? 'themed' : 'default')

    // Calcul de la hauteur en fonction de la largeur si non spécifiée
    const calculatedHeight = logoHeight || (iconOnly ? logoWidth : logoWidth / 3.2)

    // Déterminer le mode à utiliser
    let modeTheme = mode ||
        (resolvedNavMode === 'themed' ? 'dark' : undefined) ||
        currentOrganization?.theme?.mode ||
        resolvedTheme ||
        'light'

    // Si le mode est "system", utiliser resolvedTheme qui contient déjà la préférence système
    if (modeTheme === 'system') {
        modeTheme = resolvedTheme || 'light'
    }

    // N'utiliser la couleur de l'organisation que si elle est premium
    const colorTheme = colorPresets.default ||
        (currentOrganization?.isPremium ? currentOrganization?.theme?.primary?.default || colorPresets.default : null) ||
        DEFAULT_PRESET_COLORS.default

    // Si une organisation spécifique est définie dans les variables d'environnement
    if (appShortName?.toLowerCase() === 'acoriss' || currentOrganization?.slug?.toLowerCase() === 'acoriss') {
        return <Image
            src={logoAcoriss}
            width={logoWidth}
            height={calculatedHeight}
            loading="lazy"
            alt="Logo Acoriss"
            className={cn("object-contain", imgClass)}
            priority={priority}
        />
    }

    // Si une organisation est connectée et qu'elle est premium avec un logo personnalisé
    if (currentOrganization && currentOrganization.isPremium) {
        // Sélectionner le logo approprié en fonction du mode
        const logoUrl = modeTheme === 'light'
            ? (iconOnly
                ? currentOrganization.logoSmall?.contentUrl
                : currentOrganization.logo?.contentUrl)
            : (iconOnly
                ? currentOrganization.logoBlackSmall?.contentUrl
                : currentOrganization.logoBlack?.contentUrl)

        if (logoUrl) {
            return (
                <Image
                    src={logoUrl}
                    width={logoWidth}
                    height={calculatedHeight}
                    loading="lazy"
                    alt={`Logo ${currentOrganization.name}`}
                    className={cn("object-contain", imgClass)}
                    style={{ ...style, margin: '10px auto 0' }}
                    priority={priority}
                />
            )
        }
    }

    // Version par défaut si aucun logo personnalisé n'est disponible
    return (
        <svg 
            viewBox={iconOnly ? '0 0 1217.64 1217.64' : '0 0 4667.39 1065.44'}
            style={{
                ...style,
                maxWidth: '100%',
                height: 'auto',
                display: 'block', // Assure que le SVG est traité comme un bloc
                overflow: 'visible' // Empêche le rognage du contenu
            }}
            className={className}
            width={logoWidth}
            height={calculatedHeight}
            preserveAspectRatio="xMidYMid meet"
        >
            <g>
                <g>
                    <g id="Blue" fill={resolvedTheme === 'light' ? colorTheme : modeTheme === 'dark' || resolvedNavMode === 'themed' ? '#ffffff' : colorTheme}>
                        <path className="cls-1"
                              d="M1074.81,217.77c-22.77-27.06-47.84-52.11-74.91-74.87l-465.97,465.92,378.21,378.21c-83.15,66.84-188.56,107.07-303.32,107.07-267.58,0-485.28-217.7-485.28-485.28S341.25,123.55,608.82,123.55c82.5,0,159.99,21.05,228.05,57.58l90.28-90.28C834.39,33.62,725.59,0,608.82,0,273.1,0,0,273.1,0,608.82s273.1,608.82,608.82,608.82c186.87,0,354.2-84.8,465.97-217.74l-391.08-391.08,391.1-391.06Z" />
                    </g>
                    <g fill={resolvedTheme === 'light' ? '#EC5B2F' : resolvedNavMode === 'themed' ? '#ffffff' : '#EC5B2F'}>
                        <path className="cls-2"
                              d="M1037.04,381.12c36.37,67.93,57.06,145.43,57.06,227.75,0,82.45-21.05,159.95-57.58,228l90.28,90.28c57.23-92.76,90.85-201.56,90.85-318.33s-33.13-225.94-90.43-318.66l-90.18,90.95Z" />
                    </g>
                </g>
                {!iconOnly && <>
                    <g id="Blue"
                       fill={resolvedTheme === 'light' ? colorTheme : modeTheme === 'dark' || resolvedNavMode === 'themed' ? '#ffffff' : colorTheme}>
                        <path className="cls-1"
                              d="M1991.15,1065.44l-322.81-373.22v373.22h-136.81V231.41h136.81v380.41l324.02-380.41h171.59l-362.41,417.61,368.41,416.42h-178.8Z" />
                        <path className="cls-1"
                              d="M2298.36,291.41c-16.81-16.8-25.2-37.59-25.2-62.41s8.39-45.59,25.2-62.39c16.8-16.8,37.59-25.2,62.41-25.2s44.39,8.41,61.2,25.2c16.8,16.8,25.2,37.59,25.2,62.39s-8.41,45.61-25.2,62.41-37.2,25.2-61.2,25.2-45.61-8.39-62.41-25.2ZM2427.96,404.22v661.22h-136.81V404.22h136.81Z" />
                        <path className="cls-1"
                              d="M3548.19,425.81c41.2,21.61,73.61,53.61,97.2,96.02s35.41,93.59,35.41,153.59v390.02h-135.61v-369.61c0-59.2-14.81-104.61-44.41-136.2s-70-47.41-121.19-47.41-91.81,15.81-121.81,47.41-45,77-45,136.2v369.61h-135.61v-369.61c0-59.2-14.81-104.61-44.41-136.2s-70-47.41-121.2-47.41-91.8,15.81-121.8,47.41-45,77-45,136.2v369.61h-136.81V404.22h136.81v75.59c22.39-27.19,50.78-48.39,85.19-63.59s71.2-22.81,110.42-22.81c52.8,0,100,11.2,141.59,33.61s73.61,54.8,96.02,97.2c20-40,51.19-71.8,93.59-95.41,42.41-23.59,88-35.41,136.81-35.41,52,0,98.59,10.81,139.8,32.41Z" />
                    </g>
                    <g fill={resolvedTheme === 'light' ? '#EC5B2F' : resolvedNavMode === 'themed' ? '#ffffff' : '#EC5B2F'}>
                        <path className="cls-2"
                              d="M3861.99,291.41c-16.81-16.8-25.2-37.59-25.2-62.41s8.39-45.59,25.2-62.39c16.8-16.8,37.59-25.2,62.41-25.2s44.39,8.41,61.2,25.2c16.8,16.8,25.2,37.59,25.2,62.39s-8.41,45.61-25.2,62.41-37.2,25.2-61.2,25.2-45.61-8.39-62.41-25.2ZM3991.6,404.22v661.22h-136.81V404.22h136.81Z" />
                        <path className="cls-2"
                              d="M4167.39,555.42c27.59-51.2,65.2-91,112.81-119.41,47.59-28.41,100.2-42.61,157.81-42.61,52,0,97.39,10.2,136.2,30.61,38.8,20.41,69.8,45.8,93,76.2v-96h138v661.22h-138v-98.41c-23.2,31.2-54.81,57.2-94.81,78s-85.61,31.2-136.8,31.2c-56.81,0-108.81-14.59-156.02-43.8-47.2-29.19-84.61-70-112.2-122.41s-41.39-111.8-41.39-178.2,13.8-125.2,41.39-176.41ZM4639.01,615.42c-18.81-33.59-43.41-59.2-73.81-76.8s-63.2-26.41-98.39-26.41-68.02,8.61-98.42,25.8c-30.41,17.2-55,42.41-73.8,75.61s-28.19,72.61-28.19,118.2,9.39,85.61,28.19,120.02,43.59,60.59,74.41,78.59c30.8,18,63.41,27,97.81,27s67.98-8.8,98.39-26.41c30.41-17.59,55-43.41,73.81-77.41,18.8-34,28.2-73.8,28.2-119.41s-9.41-85.19-28.2-118.8Z" />
                    </g>
                </>}
            </g>
        </svg>
    )
}

export default Logo