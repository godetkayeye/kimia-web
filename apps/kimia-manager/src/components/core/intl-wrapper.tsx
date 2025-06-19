'use client';

import { IntlErrorCode, NextIntlClientProvider } from 'next-intl'

export default function IntlWrapper({children, messages, locale}: {children: any; messages: any; locale: string}) {
    const onError = (error: any) => {
        if (error.code === IntlErrorCode.MISSING_MESSAGE) {
            /*if (process.env.NODE_ENV === 'development') {
                console.warn('Message manquant :', error.message);
            }*/
            return;
        }
        console.error(error);
    };

    return (
        <NextIntlClientProvider
            messages={messages}
            locale={locale}
            onError={onError}
            //timeZone="Europe/Paris"
            //now={new Date()}
        >
            {children}
        </NextIntlClientProvider>
    );
}