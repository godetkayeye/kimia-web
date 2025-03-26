import {Metadata} from "next";
import logoImg from "@public/logo.png";
import logoIconImg from "@public/logo-short.png";
import {OpenGraph} from "next/dist/lib/metadata/types/opengraph-types";
import {LAYOUT_OPTIONS} from "./enums";

enum MODE {
    DARK = "dark",
    LIGHT = "light",
}

export const siteConfig = {
    title: "Acoriss",
    description: `Acoriss`,
    logo: logoImg,
    icon: logoIconImg,
    mode: MODE.LIGHT,
    layout: LAYOUT_OPTIONS.BERYLLIUM,
};

export const metaObject = (
    title?: string,
    openGraph?: OpenGraph,
    description: string = siteConfig.description
): Metadata => {
    return {
        title: title ? `${title} - Acoriss` : siteConfig.title,
        description,
        openGraph: openGraph ?? {
            title: title ? `${title} - Acoriss` : title,
            description,
            url: "https://acoriss.com",
            siteName: "Acoriss",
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
