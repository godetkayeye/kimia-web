import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";
import { env } from "@/env.mjs";
import { cookies } from "next/headers";
import { tokenCookiesKey } from "@/config/constants";
import { User } from "@core/types/user";
import { pagesOptions } from "@/app/api/auth/[...nextauth]/pages-options";

const axiosInstance = axios.create({
    baseURL: env.NEXT_PUBLIC_API_ENDPOINT,
    ...(process.env.NODE_ENV === 'development' && {
        httpsAgent: new (require('https').Agent)({rejectUnauthorized: false})
    }),
});

async function fetchUserData(accessToken: string): Promise<User | null> {
    const {data} = await axiosInstance.get('/users/about', {
        headers: {Authorization: `Bearer ${accessToken}`},
    });
    return data;
}

export const authOptions: NextAuthOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    pages: {...pagesOptions},
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60,
    },
    callbacks: {
        async jwt({token, user, trigger}: any) {
            if (user) {
                token.user = user;
                token.accessToken = user.token;
                token.refreshToken = user.refresh_token;
            }

            if (trigger === 'update') {
                token.user = { ...token.user, ...user };
            }
            // Check if token needs refresh
            if (token?.accessToken) {
                try {
                    const response = await axiosInstance.post('/token/refresh', {
                        refresh_token: token.refreshToken
                    });

                    token.accessToken = response.data.token;
                    token.refreshToken = response.data.refresh_token;
                    cookies().set(tokenCookiesKey, response.data.token);
                } catch (error) {
                    return token;
                }
            }

            return token
        },
        async session({session, token}: any) {
            return {
                ...session,
                user: token?.user,
                accessToken: token?.accessToken,
                refreshToken: token?.refreshToken,
            }
        },
        // Ajouter un callback de redirection
        async redirect({ url, baseUrl }) {
            // Forcer l'utilisation de baseUrl qui est défini par NEXTAUTH_URL
            if (url.startsWith('/')) {
                return `${baseUrl}${url}`;
            }
            // Si l'URL commence par le baseUrl, c'est une URL interne
            if (url.startsWith(baseUrl)) {
                return url;
            }
            // Si l'URL est une URL absolue mais pas le baseUrl, vérifier si c'est l'API
            if (url.startsWith('http://localhost') || url.startsWith('https://localhost')) {
                // Si c'est l'API, rediriger vers la page d'accueil
                if (url.includes('/api/')) {
                    return baseUrl;
                }
            }
            // Sinon, rediriger vers la page d'accueil
            return baseUrl;
        },
    },
    providers: [
        CredentialsProvider({
            id: 'credentials',
            name: 'Login',
            credentials: {
                email: {label: 'Email', type: 'email', placeholder: 'email@example.com'},
                password: {label: 'Password', type: 'password'},
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials.password) {
                    return null
                }

                try {
                    const response = await axiosInstance.post(`/authentication_token`, // Utiliser un chemin relatif
                        {
                            email: credentials.email,
                            password: credentials.password,
                        },
                        {
                            headers: {
                                "Accept": 'application/json'
                            }
                        }
                    )

                    const {token, refresh_token} = response.data
                    const userData = await fetchUserData(token)

                    cookies().set(tokenCookiesKey, token)
console.log('User data:', userData);
                    return {
                        ...userData,
                        id: "0",
                        token,
                        refresh_token,
                    } as any;
                } catch (error) {
                    console.error("Erreur d'authentification:", error);
                    throw new Error("'Échec de l'authentification'")
                }
            },
        })
    ],
};