import { Metadata } from 'next';
import logoImg from '@public/img/logo.svg';
import { LAYOUT_OPTIONS } from '@core/config/enums';
import logoIconImg from '@public/img/logo-short.svg';
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types';
import { routes } from "@core/config/routes";
import { env } from '@/env.mjs';

export enum MODE {
  DARK = 'dark',
  LIGHT = 'light',
}

export const siteConfig = {
  title: env.NEXT_PUBLIC_APP_NAME || 'Kimia Manager - The ERP of the future',
  description: env.NEXT_PUBLIC_APP_DESCRIPTION || 'Un ERP qui vous facilite la gestion de votre entreprise',
  logo: logoImg,
  icon: logoIconImg,
  mode: MODE.LIGHT,
  layout: LAYOUT_OPTIONS.HYDROGEN,
  authenticatedEntryPath: routes.self,
  appEntryPath: routes.self.index,
  tourPath: '/kimia-tour',
  locale: env.NEXT_PUBLIC_APP_LOCALE || 'fr',
  favicon: {
    icon: '/favicon.ico',
    icon16: '/favicon-16x16.png',
    icon32: '/favicon-32x32.png',
    apple: '/apple-touch-icon.png',
    manifest: '/manifest.json'
  }
};

export const metaObject = (
  title?: string,
  openGraph?: OpenGraph,
  description: string = siteConfig.description
): Metadata => {
  return {
    title: title ? `${title} - ${siteConfig.title}` : siteConfig.title,
    description,
    icons: {
      icon: [
        { url: siteConfig.favicon.icon32, sizes: '32x32', type: 'image/png' },
        { url: siteConfig.favicon.icon16, sizes: '16x16', type: 'image/png' },
      ],
      apple: [
        { url: siteConfig.favicon.apple }
      ],
      other: [
        {
          rel: 'manifest',
          url: siteConfig.favicon.manifest,
        },
      ],
    },
    openGraph: openGraph ?? {
      title: title ? `${title} - ${siteConfig.title}` : siteConfig.title,
      description,
      url: env.NEXT_PUBLIC_APP_URL,
      siteName: siteConfig.title,
      images: {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: siteConfig.title
      },
      locale: siteConfig.locale,
      type: 'website',
      countryName: env.NEXT_PUBLIC_APP_COUNTRY,
    },
  };
};