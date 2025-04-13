import { Metadata } from 'next';
import logoImg from '@public/logo.svg';
import { LAYOUT_OPTIONS } from '@/config/enums';
import logoIconImg from '@public/logo-short.svg';
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types';
import {routes} from "@/config/routes.ts";

export enum MODE {
  DARK = 'dark',
  LIGHT = 'light',
}

export const siteConfig = {
  title: 'Kimia Manager - The ERP of the future',
  description: `Un ERP qui vous facilite la gestion de votre entreprise`,
  logo: logoImg,
  icon: logoIconImg,
  mode: MODE.LIGHT,
  layout: LAYOUT_OPTIONS.HYDROGEN,
  authenticatedEntryPath: routes.self,
  appEntryPath: routes.self.index,
  unAuthenticatedEntryPath: routes.auth.login,
  tourPath: '/',
  locale: 'fr',
  // TODO: favicon
};

export const metaObject = (
  title?: string,
  openGraph?: OpenGraph,
  description: string = siteConfig.description
): Metadata => {
  return {
    title: title ? `${title} - Kimia Manager` : siteConfig.title,
    description,
    openGraph: openGraph ?? {
      title: title ? `${title} - Kimia Manager` : title,
      description,
      url: 'https://isomorphic-furyroad.vercel.app',
      siteName: 'Kimia Manager', // https://developers.google.com/search/docs/appearance/site-names
      images: {
        url: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/itemdep/isobanner.png',
        width: 1200,
        height: 630,
      },
      locale: 'en_US',
      type: 'website',
    },
  };
};
