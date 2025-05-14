import {Metadata} from "next";
import logoImg from "@public/file.png";
import {OpenGraph} from "next/dist/lib/metadata/types/opengraph-types";
import {LAYOUT_OPTIONS} from "./enums";

enum MODE {
    DARK = "dark",
    LIGHT = "light",
}

export const siteConfig = {
    title: "Ministère des Postes, Télécommunication et Numérique.",
    description: `Ministère des Postes, Télécommunication et Numérique.`,
    logo: logoImg,
    icon: logoImg,
    mode: MODE.LIGHT,
    layout: LAYOUT_OPTIONS.BERYLLIUM,
};

export const metaObject = (
    title?: string,
    openGraph?: OpenGraph,
    description: string = siteConfig.description
): Metadata => {
    return {
        title: title ? `${title} - Ministère des Postes, Télécommunication et Numérique` : siteConfig.title,
        description,
        openGraph: openGraph ?? {
            title: title ? `${title} - Ministère des Postes, Télécommunication et Numérique` : title,
            description,
            url: "https://ptn.com",
            siteName: "Ministère des Postes, Télécommunication et Numérique",
            images: {
                url: "https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/itemdep/isobanner.png",
                width: 1200,
                height: 630,
            },
            locale: "fr_FR",
            type: "website",
        },
    };
};
