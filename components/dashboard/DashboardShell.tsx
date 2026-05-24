"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DashboardProvider } from "@/context/DashboardContext";
import TopBar from "@/components/dashboard/TopBar";
import Sidebar from "@/components/dashboard/Sidebar";
import PreviewPanel from "@/components/dashboard/PreviewPanel";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#020208] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-neon-pink/30 border-t-neon-pink animate-spin" />
          <p className="text-sm text-white/30">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <DashboardProvider>
      <div className="min-h-screen bg-[#020208] cursor-auto">
        <TopBar />
        <div className="flex pt-16">
          <Sidebar />
          <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8">{children}</main>
          <PreviewPanel />
        </div>
      </div>
    </DashboardProvider>
  );
}
