"use client";

import { SessionProvider } from "next-auth/react";
import { StoryProvider } from "@/context/StoryContext";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <StoryProvider>{children}</StoryProvider>
    </SessionProvider>
  );
}