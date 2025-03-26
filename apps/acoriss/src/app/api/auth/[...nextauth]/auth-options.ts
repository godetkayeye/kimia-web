import CredentialsProvider from 'next-auth/providers/credentials';
import axios from 'axios';
import {env} from '@/env.mjs';
import {pagesOptions} from './pages-options';
import {cookies} from "next/headers";
import {tokenCookiesKey} from "@/config/constants.ts";

interface UserData {
    fullName: string;
    lastname: string;
    firstname: string;
    surname: string;
    email: string;
    roles: string;
    token?: string;
    refresh_token?: string;
}

declare module 'next-auth' {
    interface JWT {
        user?: UserData;
    }

    interface Session {
        user?: UserData;
    }
}

const axiosInstance = axios.create({
    baseURL: env.NEXT_PUBLIC_API_ENDPOINT,
    httpsAgent: new (require('https').Agent)({rejectUnauthorized: false}),
});

async function fetchUserData(accessToken: string): Promise<UserData | null> {
    const {data} = await axiosInstance.get('/users/about', {
        headers: {Authorization: `Bearer ${accessToken}`},
    });
    return data;
}


export const authOptions = {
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

            return token;
        },
        async session({session, token}: any) {
            return {
                ...session,
                user: token?.user,
                accessToken: token?.accessToken,
                refreshToken: token?.refreshToken,
            }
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
                    const {data} = await axiosInstance.post(`${env.NEXT_PUBLIC_API_ENDPOINT}/authentication_token`, {
                        email: credentials.email,
                        password: credentials.password,
                    })

                    const {token, refresh_token} = data
                    const userData = await fetchUserData(token)

                    cookies().set(tokenCookiesKey, token)

                    return {
                        id: "0",
                        fullName: userData.fullName,
                        lastname: userData.lastname,
                        firstname: userData.firstname,
                        surname: userData.surname,
                        email: userData.email,
                        token,
                        refresh_token,
                        roles: userData.roles,
                    };
                } catch {
                    console.log("Échec de l'authentification")
                }
            },
        }),

        CredentialsProvider({
            id: 'register',
            name: 'Register',
            credentials: {
                firstname: {label: 'Firstname', type: 'text', placeholder: 'firstname'},
                lastname: {label: 'Lastname', type: 'text', placeholder: 'lastname'},
                surname: {label: 'Lastname', type: 'text', placeholder: 'lastname'},
                email: {label: 'Email', type: 'email', placeholder: 'email@example.com'},
                phone: {label: 'Phone', type: 'text', placeholder: '0800000000'},
                country: {label: 'Country', type: 'text', placeholder: 'COD'},
                plainPassword: {label: 'Password', type: 'password'},
            },
            async authorize(credentials) {
                try {
                    const {data} = await axiosInstance.post(`${env.NEXT_PUBLIC_API_ENDPOINT}/users`, {
                        firstname: credentials.firstname,
                        lastname: credentials.lastname,
                        surname: credentials.surname,
                        email: credentials.email,
                        phone: credentials.phone,
                        country: credentials.country,
                        plainPassword: credentials.plainPassword,
                    })

                    const {token} = data

                    const userData = await fetchUserData(token)

                    cookies().set(tokenCookiesKey, token)

                    return {
                        id: "0",
                        fullName: userData.fullName,
                        lastname: userData.lastname,
                        firstname: userData.firstname,
                        surname: userData.surname,
                        email: userData.email,
                    };
                } catch {
                   console.log("Échec de l’inscription")
                }
            },
        }),
    ],
};
