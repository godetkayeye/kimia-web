import CredentialsProvider from 'next-auth/providers/credentials';
import axios from 'axios';
import {env} from '@/env.mjs';
import {pagesOptions} from './pages-options';
import {cookies} from "next/headers";
import {tokenCookiesKey} from "@/config/constants.ts";
import {jwtDecode} from "jwt-decode";

interface UserData {
    id: string;
    fullName: string;
    lastName: string;
    firstName: string;
    displayName: string;
    personType: string;
    email: string;
    roles: string;
    office: any;
    profile: object;
    lastLoginAt?: string;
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
        async jwt({token, user}: any) {
            if (user) {
                token.user = user;
            }
            return token
        },
        async session({session, token}: any) {
            return {
                ...session,
                user: token?.user,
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
                    const {data} = await axiosInstance.post(
                        `${env.NEXT_PUBLIC_API_ENDPOINT}/authentication_token`,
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

                    const {token} = data

                    const user: UserData = await fetchUserData(token)

                    const decode = jwtDecode(token)

                    const {roles} = decode as unknown as never

                    cookies().set(tokenCookiesKey, token)

                    return {
                        ...user,
                        roles: roles,
                    };
                } catch {
                    throw new Error('Échec de l’authentification')
                }
            },
        })
    ],
};
