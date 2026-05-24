"use client";
import { useDashboard } from "@/context/DashboardContext";
import { useStory } from "@/context/StoryContext";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

export default function PreviewPanel() {
  const { previewOpen, togglePreview } = useDashboard();
  const { story } = useStory();

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={togglePreview}
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-16 bg-dark2/80 border border-r-0 border-white/[0.07] rounded-l-lg items-center justify-center hover:bg-dark2 transition-colors"
        title={previewOpen ? "Hide preview" : "Show preview"}
      >
        {previewOpen ? (
          <EyeSlashIcon className="w-4 h-4 text-white/40" />
        ) : (
          <EyeIcon className="w-4 h-4 text-white/40" />
        )}
      </button>

      {/* Panel */}
      <aside
        className="hidden lg:block shrink-0 border-l border-white/[0.07] bg-[#080818]/40 transition-all duration-300 overflow-hidden"
        style={{ width: previewOpen ? 360 : 0 }}
      >
        <div className="w-[360px] h-[calc(100vh-4rem)] overflow-y-auto p-5">
          <h3 className="text-xs text-white/40 uppercase tracking-widest mb-4">
            Live Preview
          </h3>

          {/* Hero preview */}
          <div className="relative rounded-2xl overflow-hidden h-48 mb-5 bg-gradient-to-br from-neon-purple/20 via-[#0d0d2b] to-neon-pink/20 flex items-center justify-center text-center p-4">
            <div>
              <h3 className="font-cormorant text-2xl font-light text-white">
                {story.heroTitle || "Your Title"}
              </h3>
              <p className="neon-pink-text font-cormorant text-sm italic mt-1">
                {story.coupleName1} & {story.coupleName2}
              </p>
              <p className="text-white/40 text-xs mt-2 line-clamp-2">
                {story.heroSubtitle}
              </p>
            </div>
          </div>

          {/* Timeline preview */}
          <div className="mb-5">
            <h4 className="text-[0.65rem] text-white/30 uppercase tracking-widest mb-3">
              Timeline
            </h4>
            <div className="space-y-0">
              {story.timeline.map((ev, i) => (
                <div key={ev.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        ev.gold ? "bg-neon-gold" : "bg-neon-pink"
                      }`}
                    />
                    {i < story.timeline.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-neon-pink/30 to-transparent min-h-[20px]" />
                    )}
                  </div>
                  <div className="pb-3">
                    <span className="text-[0.6rem] text-neon-blue uppercase tracking-wider">
                      {ev.date}
                    </span>
                    <p className="text-xs text-white/70">
                      {ev.emoji} {ev.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery preview */}
          <div>
            <h4 className="text-[0.65rem] text-white/30 uppercase tracking-widest mb-3">
              Gallery
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {story.gallery
                .filter((g) => g.src)
                .map((item) => (
                  <div
                    key={item.id}
                    className="aspect-square rounded-lg overflow-hidden bg-[#0d0d2b]"
                  >
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        className="w-full h-full object-cover"
                        muted
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.label}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ))}
              {story.gallery.filter((g) => g.src).length === 0 && (
                <div className="col-span-2 text-center py-6 text-white/20 text-xs">
                  No media uploaded yet
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
