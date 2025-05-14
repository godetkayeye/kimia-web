import cn from "@core/utils/class-names";
import currentOrganization from "@core/services/organization";
import Image from "next/image";
import { useTheme } from "next-themes";
//@ts-ignore
import logoAcoriss from '../../public/img/logo-acoriss.png';
import {ThemeMode, ThemeNavMode} from "@core/utils/theme-utils.ts";
import {DEFAULT_PRESET_COLORS} from "@core/config/color-presets.ts";

export interface LogoProps {
    iconOnly?: boolean;
    className?: string;
    mode?: ThemeMode;
    navMode?: ThemeNavMode;
    style?: React.CSSProperties;
    logoWidth?: number;
    color?: string;
    imgClass?: string;
    priority?: boolean;
}

const Logo = (
    {
        iconOnly = false,
        mode,
        className,
        navMode = 'default',
        style,
        logoWidth = 180,
        color,
        imgClass,
        priority
    }: LogoProps) => {
    const appShortName = process.env.NEXT_PUBLIC_APP_SHORT_NAME;
    const { resolvedTheme } = useTheme();
    
    // Déterminer le mode à utiliser
    // 1. Utiliser le mode explicitement fourni
    // 2. Si navMode est 'themed', utiliser 'dark'
    // 3. Si l'organisation a une préférence de thème, l'utiliser
    // 4. Utiliser le thème résolu du système
    // 5. Fallback sur 'light'
    const modeTheme = mode || 
                     (navMode === 'themed' ? 'dark' : undefined) || 
                     currentOrganization?.theme?.mode ||
                     resolvedTheme ||
                     'light';

    const colorTheme = color || currentOrganization?.theme?.primaryColor || DEFAULT_PRESET_COLORS.default;

    // Si une organisation spécifique est définie dans les variables d'environnement
    if (appShortName?.toLowerCase() === "acoriss" || currentOrganization?.slug.toLowerCase() === "acoriss") {
        return <Image
            src={logoAcoriss}
            width={logoWidth}
            height={logoWidth}
            loading="lazy"
            alt="Logo Acoriss"
            className={imgClass}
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
                : currentOrganization.logoBlack?.contentUrl);
        
        if (logoUrl) {
            return (
                <Image
                    src={logoUrl}
                    width={logoWidth}
                    height={logoWidth}
                    loading="lazy"
                    alt={`Logo ${currentOrganization.name}`}
                    className={imgClass}
                    style={{margin: "10px auto 0"}}
                    priority={priority}
                />
            );
        }
    }

    // Version par défaut si aucun logo personnalisé n'est disponible
    return (<svg viewBox={cn(!iconOnly ? "0 0 877.8 273.9" : "0 0 273.9 273.9")}
                 style={{
                     ...style,
                 }}
                 className={className}
                 width={logoWidth}
                 height={logoWidth / (!iconOnly ? 3.2 : 1)}
    >
            <g>
                <g id="Noir" fill={modeTheme === 'dark' || navMode === 'themed' ? '#ffffff' : '#000000'}>
                    <path id="XMLID_1514_" className="st18"
                          d="M132.4,76.6c3.7-2.4,5.9-4,10.9-4.7V24.7h-51v162h51v-51.8c-8-1.5-15.5-6.3-20.5-13.9C113.1,106.2,117.6,86.3,132.4,76.6z"/>
                    {!iconOnly && <>
                        <path id="XMLID_1526_" className="st18" d="M304.5,184.3h-50V22.9h50V184.3z"/>
                        <path id="XMLID_1524_" className="st18" d="M446.5,83c3.5,6.3,6.6,11.8,9.3,16.5c2.7,4.7,5,9,7,12.7c2,3.7,3.8,7.1,5.3,10.1
              c1.5,3.1,3,6,4.5,8.9c1.3-2.9,2.7-5.8,4.2-8.8c1.5-3,3.3-6.4,5.3-10.1c2-3.8,4.3-8,7-12.7c2.7-4.7,5.8-10.1,9.3-16.4l25.8-45.9
              c2.9-5.1,6.6-9.3,11-12.4c4.4-3.1,9.9-4.7,16.5-4.7c6.3,0,11.9,1.8,17,5.4c5.1,3.6,8.7,9.2,11,16.8l40.8,141.9h-49.7l-15.2-56.2
              c-2.6-9.2-4.7-17.2-6.5-24.1c-1.8-6.9-3.3-13.7-4.6-20.3c-2.7,5.6-5.8,11.9-9.2,18.7c-3.4,6.8-7.8,15.5-13.3,25.9l-21.7,40.5
              c-2.1,4-4.2,7.2-6.4,9.5c-2.2,2.3-4.4,4.1-6.6,5.4c-2.3,1.3-4.7,2.1-7.2,2.5c-2.6,0.4-5.4,0.6-8.4,0.6c-3.1,0-5.9-0.2-8.4-0.6
              c-2.6-0.4-5-1.2-7.2-2.5c-2.3-1.3-4.5-3.1-6.6-5.4c-2.2-2.3-4.3-5.5-6.4-9.5l-21.7-40.8c-2.9-5.5-5.5-10.4-7.7-14.7
              c-2.3-4.3-4.3-8.2-6.2-11.7c-1.9-3.5-3.5-6.6-4.8-9.5c-1.4-2.9-2.7-5.7-4-8.4c-1.3,6.4-2.8,13.2-4.6,20.2
              c-1.8,7-3.9,15.1-6.3,24.3l-15.2,56.2h-49l41.8-141.9c2.3-7.6,6-13.2,11.1-16.8c5.1-3.6,10.9-5.4,17.1-5.4
              c6.4,0,11.9,1.5,16.3,4.6c4.4,3.1,8.1,7.2,11,12.6L446.5,83z"/>
                        <path id="XMLID_1521_" className="st18" d="M689.4,184.3h-50V22.9h50V184.3z"/>
                        <path id="XMLID_1520_" className="st18" d="M869,184.7h-49L788.6,84.4l-30.7,100.4h-49c4-12,8-22.9,12-34.4
              c8.1-23.1,30.9-88.3,34.2-97.8c2.8-7.9,5.6-16.4,11.5-22.7c6.4-6.9,16-9.6,25.2-8.8c11,0.9,20.7,7.1,25.5,17
              c1.6,3.2,2.6,6.5,3.9,10.2c3.7,10.5,27,77.4,35,100.3C860.6,160.6,864.8,172.7,869,184.7z"/>
                    </>}
                </g>
                <g id="Orange" fill={navMode === 'themed' ? "#ffffff" : colorTheme}>
                    {!iconOnly && <>
                        <g id="XMLID_1561_">
                            <path id="XMLID_1596_" className="st23" d="M332,258.8l-0.1-34.4l-17,28.4h-4.3l-17-28v33.9h-9.2v-51.8h7.9l20.6,34.4l20.2-34.4h7.9
      l0.1,51.8H332z"/>
                            <path id="XMLID_1593_" className="st23" d="M388.7,246.8h-25.9l-5.1,12h-9.9l23.3-51.8h9.5l23.4,51.8h-10.1L388.7,246.8z
       M385.5,239.2l-9.8-22.7l-9.7,22.7H385.5z"/>
                            <path id="XMLID_1591_" className="st23"
                                  d="M456.6,206.9v51.8h-7.9l-28.6-35.1v35.1h-9.6v-51.8h7.9l28.6,35.1v-35.1H456.6z"/>
                            <path id="XMLID_1588_" className="st23" d="M504.2,246.8h-25.9l-5.1,12h-9.9l23.3-51.8h9.5l23.4,51.8h-10.1L504.2,246.8z M501,239.2
      l-9.8-22.7l-9.7,22.7H501z"/>
                            <path id="XMLID_1586_" className="st23" d="M560.6,232.3h9.1v20.7c-2.7,2.1-5.8,3.8-9.3,4.9c-3.6,1.1-7.2,1.7-11,1.7
      c-5.3,0-10-1.1-14.3-3.4c-4.2-2.3-7.6-5.5-10-9.5c-2.4-4-3.6-8.6-3.6-13.7c0-5.1,1.2-9.6,3.6-13.7c2.4-4,5.8-7.2,10-9.5
      c4.3-2.3,9.1-3.4,14.4-3.4c4.3,0,8.3,0.7,11.8,2.1c3.6,1.4,6.5,3.5,9,6.3l-6.1,5.9c-3.9-3.9-8.7-5.9-14.3-5.9
      c-3.7,0-6.9,0.8-9.7,2.3c-2.8,1.5-5.1,3.7-6.7,6.4c-1.6,2.8-2.4,5.9-2.4,9.5c0,3.5,0.8,6.6,2.4,9.3c1.6,2.8,3.8,4.9,6.7,6.5
      c2.8,1.6,6.1,2.4,9.7,2.4c4,0,7.6-0.9,10.7-2.7V232.3z"/>
                            <path id="XMLID_1584_" className="st23"
                                  d="M621.3,250.7v8.1h-38.9v-51.8h37.8v8.1H592v13.5h25v7.9h-25v14.3H621.3z"/>
                            <path id="XMLID_1581_" className="st23" d="M665.9,258.8l-10.6-15.2c-0.4,0-1.1,0.1-2,0.1h-11.7v15.1H632v-51.8h21.3
      c4.5,0,8.4,0.7,11.7,2.2c3.3,1.5,5.9,3.6,7.7,6.4c1.8,2.8,2.7,6,2.7,9.8c0,3.9-0.9,7.3-2.9,10.1c-1.9,2.8-4.6,4.9-8.2,6.3
      l11.9,17H665.9z M662.4,217.8c-2.2-1.8-5.4-2.7-9.5-2.7h-11.3v20.7h11.3c4.2,0,7.4-0.9,9.5-2.7c2.2-1.8,3.3-4.4,3.3-7.7
      C665.7,222.1,664.6,219.5,662.4,217.8z"/>
                        </g>
                    </>}
                    <g id="XMLID_1541_">
                        <g id="XMLID_1618_">
                            <path id="XMLID_1623_" className="st21" d="M13.6,104.1L13.6,104.1c0-2.8,2.3-5.2,5.2-5.2h17.5c2.8,0,5.2,2.3,5.2,5.2l0,0
        c0,2.8-2.3,5.2-5.2,5.2H18.7C15.9,109.3,13.6,107,13.6,104.1L13.6,104.1z"/>
                            <path id="XMLID_1622_" className="st21" d="M28.3,49L28.3,49c1.4-2.5,4.6-3.3,7-1.9l15.1,8.7c2.5,1.4,3.3,4.6,1.9,7l0,0
        c-1.4,2.5-4.6,3.3-7,1.9l-15.1-8.7C27.8,54.6,26.9,51.5,28.3,49L28.3,49z"/>
                            <path id="XMLID_1621_" className="st21" d="M68.7,8.7L68.7,8.7c2.5-1.4,5.6-0.6,7,1.9l8.7,15.1c1.4,2.5,0.6,5.6-1.9,7l0,0
        c-2.5,1.4-5.6,0.6-7-1.9l-8.7-15.1C65.4,13.2,66.2,10.1,68.7,8.7L68.7,8.7z"/>
                            <path id="XMLID_1620_" className="st21" d="M28.3,159.3L28.3,159.3c-1.4-2.5-0.6-5.6,1.9-7l15.1-8.7c2.5-1.4,5.6-0.6,7,1.9l0,0
        c1.4,2.5,0.6,5.6-1.9,7l-15.1,8.7C32.9,162.6,29.8,161.7,28.3,159.3L28.3,159.3z"/>
                            <path id="XMLID_1619_" className="st21" d="M68.7,199.6L68.7,199.6c-2.5-1.4-3.3-4.6-1.9-7l8.7-15.1c1.4-2.5,4.6-3.3,7-1.9l0,0
        c2.5,1.4,3.3,4.6,1.9,7l-8.7,15.1C74.3,200.2,71.2,201,68.7,199.6L68.7,199.6z"/>
                        </g>
                    </g>
                    <path id="XMLID_1532_" className="st29" d="M736.5,184.6c-0.1,0-0.1,0.1-0.2,0.1c0,0,0,0,0,0c0,0,0,0,0,0c0,0,0,0,0.1,0
    C736.4,184.8,736.4,184.7,736.5,184.6c0.1,0,0.2-0.1,0.3-0.2C736.7,184.5,736.6,184.6,736.5,184.6z M725,184.6
    c-0.1,0-0.1,0.1-0.2,0.1c0,0,0,0,0,0c0,0,0,0,0,0c0,0,0,0,0.1,0C724.9,184.8,724.9,184.7,725,184.6c0.1,0,0.2-0.1,0.3-0.2
    C725.2,184.5,725.1,184.6,725,184.6z"/>
                    <g id="XMLID_1516_">
                        <path id="XMLID_1519_" className="st21" d="M235.6,171.2l-1.3,13.7l-13.6,1.9l-57-54.8c1.7-0.7,3.4-1.6,5-2.7
      c4.7-3.1,8.4-7.2,10.9-11.9L235.6,171.2z"/>
                        <path id="XMLID_1518_" className="st21" d="M228.2,36.4l-48.6,50.6c-0.5-0.9-1-1.8-1.6-2.7c-3.6-5.5-8.6-9.5-14.2-11.9l48.9-50.9
      l13.7,1.3L228.2,36.4z"/>
                        <path id="XMLID_1517_" className="st21" d="M166.5,91.9c5.7,8.7,3.3,20.3-5.4,26c-8.7,5.7-20.3,3.3-26-5.4c-5.7-8.7-3.3-20.3,5.4-26
      C149.2,80.8,160.9,83.2,166.5,91.9L166.5,91.9z"/>
                    </g>
                </g>
            </g>
        </svg>
    )
}

export default Logo;