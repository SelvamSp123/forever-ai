"use client";
import { useSession } from "next-auth/react";
import { useStory } from "@/context/StoryContext";

export default function SettingsTab() {
  const { data: session } = useSession();
  const user = session?.user;
  const { resetStory } = useStory();

  return (
    <div>
      <h1 className="font-cormorant text-2xl lg:text-3xl font-light mb-6">
        Settings
      </h1>

      <div className="max-w-lg space-y-4">
        {/* Account info */}
        <div className="glass-card p-5">
          <h3 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            Account Info
          </h3>
          <div className="space-y-2">
            <p className="text-sm">
              <span className="text-white/40">Name: </span>
              {user?.name || "—"}
            </p>
            <p className="text-sm">
              <span className="text-white/40">Email: </span>
              {user?.email || "—"}
            </p>
          </div>
        </div>

        {/* Danger zone */}
        <div className="glass-card p-5 border-neon-pink/15 bg-neon-pink/[0.03]">
          <h3 className="text-xs text-neon-pink uppercase tracking-widest mb-2">
            Danger Zone
          </h3>
          <p className="text-xs text-white/40 mb-4">
            Reset your story back to default demo content. This cannot be
            undone.
          </p>
          <button
            onClick={() => {
              if (
                window.confirm(
                  "Reset all story data to defaults? This cannot be undone."
                )
              ) {
                resetStory();
              }
            }}
            className="text-sm text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded-xl px-4 py-2 hover:bg-neon-pink/20 transition-colors"
          >
            Reset Story to Default
          </button>
        </div>
      </div>
    </div>
  );
}
