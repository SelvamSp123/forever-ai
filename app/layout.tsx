import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { StoryProvider } from "@/context/StoryContext";

export const metadata: Metadata = {
  title: "ForeverAI – Romantic Proposal & Wedding SaaS",
  description: "Create breathtaking digital proposals & wedding experiences powered by AI.",
  openGraph: {
    title: "ForeverAI – You & Me Forever",
    description: "Create breathtaking digital proposals & wedding experiences powered by AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Rajdhani:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <StoryProvider>
            {children}
          </StoryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
