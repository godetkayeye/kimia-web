import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { routes } from "./config/routes";
import axiosInstance from "./services/axios";
import { cookies } from "next/headers";
import { tokenCookiesKey } from "./config/constants";

const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: 'Connexion',
      credentials: {
        username: {
          label: 'Email',
          type: 'email',
          placeholder: 'hello@example.com'
        },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials.password) {
          return null
        }

        try {
          const { data } = await axiosInstance.post('/login', { username: credentials.username, password: credentials.password })
          const { token } = data
          const decode = jwtDecode(token)
          const { id, firstname, lastname, email, avatar } = decode as unknown as never

          cookies().set(tokenCookiesKey, token)

          return {
            id,
            email,
            name: `${firstname} ${lastname}`,
            image: avatar,
          }
        } catch {
          return null
        }
      }
    }),
  ],
  callbacks: {
    session: async ({ session }) => {
      return {
        ...session,
        user: {
          ...session.user,
        },
      };
    },
  },
  pages: {
    signIn: routes.login,
    error: routes.login,
  }
};

export default authOptions;