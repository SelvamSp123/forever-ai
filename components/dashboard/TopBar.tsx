"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useDashboard } from "@/context/DashboardContext";
import {
  Bars3Icon,
  ArrowLeftIcon,
  ArrowLeftOnRectangleIcon,
} from "@heroicons/react/24/outline";

export default function TopBar({ saved }: { saved?: boolean }) {
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();
  const { toggleSidebar } = useDashboard();

  return (
    <div className="fixed top-0 inset-x-0 z-50 h-16 bg-[#020208]/95 backdrop-blur-xl border-b border-white/[0.08] flex items-center justify-between px-4 lg:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors"
        >
          <Bars3Icon className="w-5 h-5 text-white/60" />
        </button>
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors text-sm"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Back to site</span>
        </button>
        <div className="w-px h-5 bg-white/10 mx-1 hidden sm:block" />
        <span className="hidden sm:inline text-sm font-medium tracking-wide text-white/80">
          ForeverAI
        </span>
      </div>

      {/* Center - mobile breadcrumb */}
      <div className="md:hidden text-xs text-white/40 uppercase tracking-widest">
        Dashboard
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <AnimatePresence>
          {saved && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-neon-blue"
            >
              Saved!
            </motion.span>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-pink to-neon-purple flex items-center justify-center text-xs font-bold">
            {user?.name?.charAt(0).toUpperCase() || "?"}
          </div>
          <span className="text-sm text-white/70 hidden sm:inline max-w-[100px] truncate">
            {user?.name || "User"}
          </span>
        </div>

        <button
          onClick={() => signOut()}
          className="flex items-center gap-1.5 text-xs text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded-lg px-3 py-1.5 hover:bg-neon-pink/20 transition-colors"
        >
          <ArrowLeftOnRectangleIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
