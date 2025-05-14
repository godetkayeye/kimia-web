import {z} from 'zod';
import {createEnv} from '@t3-oss/env-nextjs';

export const env = createEnv({
    /*
     * ServerSide Environment variables, not available on the client.
     */
    server: {
        NODE_ENV: z.enum(['development', 'test', 'production']),
        NEXT_PUBLIC_API_URL: z.string(), // Utilisez z.string() pour valider
        NEXT_PUBLIC_API_ENDPOINT: z.string(),
        SMTP_HOST: z.string().optional(),
        SMTP_PORT: z.string().optional(),
        SMTP_USER: z.string().optional(),
        SMTP_PASSWORD: z.string().optional(),
        SMTP_FROM_EMAIL: z.string().email().optional(),
    },
    /*
     * Environment variables available on the client (and server).
     */
    client: {
        NEXT_PUBLIC_API_URL: z.string(),
        NEXT_PUBLIC_APP_NAME: z.string().optional(),
        NEXT_PUBLIC_GOOGLE_MAP_API_KEY: z.string().optional(),
    },
    runtimeEnv: {
        ...process.env, // Assurez-vous que les variables nécessaires sont définies ici
    },
});
