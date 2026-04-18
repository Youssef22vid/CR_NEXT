"use client";

import React from "react";
import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";
import UserProvider from "./UserProvider/UserProvider";
import  WishProvider  from "../../WishProvider";
import CountProvider from "../../CountProvider";
import { Toaster } from "@/components/ui/sonner";

export default function AllProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SessionProvider>
        <UserProvider>
          <WishProvider>
            <CountProvider>
              {children}
              <Toaster />
            </CountProvider>
          </WishProvider>
        </UserProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}