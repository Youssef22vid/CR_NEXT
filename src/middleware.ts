// import { getToken } from "next-auth/jwt";
// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export async function proxy(request: NextRequest) {
//   const token = await getToken({ req: request });
//   if (token) {
//     NextResponse.next();
//   } else {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }
// }

// export const config = {
import { auth } from "./lib/auth";
import { NextRequest, NextResponse } from "next/server";

const protectedPages = ["/cart", "/profile", "/orders"];
const authPages = ["/login", "/register"];

export default async function proxy(req: NextRequest) {
  const session = await auth();
  const { pathname } = req.nextUrl;

  if (protectedPages.includes(pathname)) {
    if (!session) {
      const loginUrl = new URL("/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (authPages.includes(pathname)) {
    if (session) {
      const homeUrl = new URL("/", req.url);
      return NextResponse.redirect(homeUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/cart", "/profile", "/allorders", "/login", "/register"],
};
