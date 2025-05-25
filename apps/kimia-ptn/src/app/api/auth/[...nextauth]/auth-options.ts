import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";
import { env } from "@/env.mjs";
import { cookies } from "next/headers";
import { tokenCookiesKey } from "@core/config/constants";
import { User } from "@core/types/user";
import { pagesOptions } from "@/app/api/auth/[...nextauth]/pages-options";

interface UserData extends User {
    token?: string;
    refresh_token?: string;
}

const axiosInstance = axios.create({
    baseURL: env.NEXT_PUBLIC_API_ENDPOINT,
    ...(process.env.NODE_ENV === 'development' && {
        httpsAgent: new (require('https').Agent)({rejectUnauthorized: false})
    }),
});

export const authOptions: NextAuthOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    pages: {...pagesOptions},
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60,
    },
    // Ajouter une configuration de redirection explicite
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
            // Si l'URL commence par le baseUrl, c'est une URL interne
            if (url.startsWith(baseUrl)) return url;
            // Si l'URL commence par /, c'est une URL relative
            if (url.startsWith("/")) return `${baseUrl}${url}`;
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
                    const response = await axiosInstance.post(`/authentication_token`,
                        {
                            email: credentials.email,
                            password: credentials.password,
                        },
                        {
                            headers: {
                                "Accept": 'application/json',
                                "Content-Type": 'application/json'
                            }
                        }
                    );

                    const {token, refresh_token} = response.data;

                    cookies().set(tokenCookiesKey, token)

                    return {
                        id: "0",
                        token,
                        refresh_token,
                    };
                } catch (error) {
                    console.error("Erreur d'authentification:", error);
                    throw new Error("Échec de l'authentification");
                }
            },
        })
    ],
};