// Simple auth function for server-side session access
import { getServerSession } from "next-auth/next";
import { authOptions } from "../app/api/auth/[...nextauth]/route";

export interface SessionUser {
  id?: string;
  _id?: string;
  name?: string;
  email?: string;
  role?: string;
  [key: string]: unknown;
}

export interface Session {
  user?: SessionUser;
  token?: string;
  [key: string]: unknown;
}

export async function auth(): Promise<Session | null> {
  const session = await getServerSession(authOptions);
  return session as Session | null;
}