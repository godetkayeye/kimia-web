import {notFound} from "next/navigation";
import {getRequestConfig} from "next-intl/server";
import {locales} from "./routing";

export default getRequestConfig(async ({locale}) => {
    // Valider que la locale est valide
    if (!locales.includes(locale as any)) notFound();

    try {
        // Charger le fichier principal
        const mainMessages = (await import(`../../messages/${locale}.json`)).default;

        // Charger les fichiers de domaine
        const domainFiles = [
            'common',
            'article',
            'organization',
            'in_generator',
            'member',
            'financial',
            'card',
            'department',
            'self',
            'subscription',
            'cart',
            'order',
            'zone',
            'box',
        ];

        let messages = {...mainMessages};

        // Fusionner tous les fichiers de domaine
        for (const domain of domainFiles) {
            try {
                const domainMessages = (await import(`../../messages/${domain}.${locale}.json`)).default;
                messages[domain] = domainMessages;
            } catch (error) {
                console.warn(`Impossible de charger les messages pour le domaine ${domain} et la locale ${locale}`);
            }
        }

        return {messages};
    } catch (error) {
        console.error(`Impossible de charger les messages pour la locale ${locale}:`, error);
        notFound();
    }
});