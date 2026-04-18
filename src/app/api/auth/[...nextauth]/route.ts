import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { User, Session} from "next-auth";
import type { JWT } from "next-auth/jwt";
import { es } from "zod/v4/locales";

interface AuthUser {
  token?: string;
  accessToken?: string;
  data?: {
    token?: string;
    accessToken?: string;
    user?: Record<string, unknown>;
  };
  user?: Record<string, unknown>;
  message?: string;
  [key: string]: unknown;
}

interface AuthToken {
  token?: string;
  accessToken?: string;
  user?: Record<string, unknown>;
  [key: string]: unknown;
}

interface CustomJWT extends JWT {
  token?: string;
  accessToken?: string;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const authOptions: any = {
  secret: process.env.NEXTAUTH_SECRET || "any_random_string_here_123",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {

        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ecommerce.routemisr.com/api/v1";
        const res = await fetch(`${baseUrl}/auth/signin`, {
          method: "POST",
          body: JSON.stringify(credentials),
          headers: { "Content-Type": "application/json" },
        });

        const user = await res.json();

        if (res.ok && user) {
          const authUser = user as AuthUser;
          return authUser?.data || user;
        }

        const authUser = user as AuthUser;
        throw new Error(authUser?.message || "Invalid credentials");
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: JWT; user: User | undefined }) {
      if (user) {
        const authUser = user as unknown as AuthUser;
        const jwtToken = token as CustomJWT;
        return {
          ...token,
          ...authUser,
          token:
            authUser.token ||
            authUser.accessToken ||
            authUser?.data?.token ||
            authUser?.user?.token ||
            jwtToken.token,
          accessToken:
            authUser.accessToken ||
            authUser?.data?.accessToken ||
            jwtToken.accessToken,
          user:
            authUser.user ||
            authUser?.data?.user ||
            authUser ||
            undefined,
        };
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      const authToken = token as AuthToken;
      session.user = (authToken.user as { name: string; email: string; role: string }) || (token as { user: { name: string; email: string; role: string } }).user;
      (session as unknown as { token?: string | null }).token =
        authToken.token || authToken.accessToken || (authToken?.user as { token?: string })?.token || null;
      return session;
    },
  },
};

// @ts-expect-error
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };