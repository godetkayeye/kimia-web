import NextAuth from "next-auth";
import { authOptions } from "./auth-options";

// Vérifier que le secret est bien défini
if (!process.env.NEXTAUTH_SECRET) {
  console.error("ATTENTION: NEXTAUTH_SECRET n'est pas défini. L'authentification ne fonctionnera pas correctement.");
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
