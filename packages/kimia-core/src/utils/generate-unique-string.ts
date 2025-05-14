/**
 * Génère une chaîne de caractères aléatoire de la longueur spécifiée
 * @param length - Longueur de la chaîne à générer (par défaut: 8)
 * @param prefix - Préfixe à ajouter à la chaîne (optionnel)
 * @returns Une chaîne de caractères unique
 */
export function generateUniqueString(length: number = 8, prefix?: string): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    
    // Utilisation de Crypto API pour une génération plus sécurisée
    const cryptoValues = new Uint32Array(length);
    crypto.getRandomValues(cryptoValues);
    
    for (let i = 0; i < length; i++) {
        result += characters.charAt(cryptoValues[i] % characters.length);
    }

    return prefix ? `${prefix}-${result}` : result;
}

/**
 * Génère un identifiant unique basé sur un timestamp et des caractères aléatoires
 * @param prefix - Préfixe à ajouter à l'identifiant (optionnel)
 * @returns Un identifiant unique
 */
export function generateUniqueId(prefix?: string): string {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 8);
    return prefix ? `${prefix}-${timestamp}${randomStr}` : `${timestamp}${randomStr}`;
}

/**
 * Génère une référence unique avec un format spécifique
 * @param prefix - Préfixe de la référence
 * @param length - Longueur de la partie aléatoire (par défaut: 6)
 * @returns Une référence unique formatée
 */
export function generateReference(prefix: string, length: number = 6): string {
    const randomPart = generateUniqueString(length);
    return `${prefix}${randomPart}`.toUpperCase();
}