"use client";
import { useStory } from "@/context/StoryContext";
import { useDashboard } from "@/context/DashboardContext";
import {
  CalendarDaysIcon,
  PhotoIcon,
  VideoCameraIcon,
  FilmIcon,
  UserGroupIcon,
  PlusCircleIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

export default function OverviewTab() {
  const { story } = useStory();
  const { setActiveTab, togglePreview } = useDashboard();

  const photos = story.gallery.filter(
    (g) => g.type === "image" && g.src
  ).length;
  const videos = story.gallery.filter(
    (g) => g.type === "video" && g.src
  ).length;
  const totalMedia = story.gallery.filter((g) => g.src).length;

  const stats = [
    {
      icon: CalendarDaysIcon,
      value: story.timeline.length,
      label: "Timeline Events",
      color: "neon-pink",
    },
    {
      icon: PhotoIcon,
      value: photos,
      label: "Photos",
      color: "neon-purple",
    },
    {
      icon: VideoCameraIcon,
      value: videos,
      label: "Videos",
      color: "neon-blue",
    },
    {
      icon: FilmIcon,
      value: totalMedia,
      label: "Total Media",
      color: "neon-gold",
    },
  ];

  const actions = [
    { label: "Edit Couple Info", icon: UserGroupIcon, tab: "couple" as const },
    {
      label: "Add Moment",
      icon: PlusCircleIcon,
      tab: "timeline" as const,
    },
    { label: "Upload Photo", icon: PhotoIcon, tab: "gallery" as const },
    { label: "Preview", icon: EyeIcon, action: togglePreview },
  ];

  return (
    <div>
      <h1 className="font-cormorant text-2xl lg:text-3xl font-light mb-6">
        Overview
      </h1>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card p-5 text-center group hover:border-neon-pink/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-neon-pink/10 flex items-center justify-center mx-auto mb-3">
              <stat.icon className="w-5 h-5 text-neon-pink" />
            </div>
            <div className="font-rajdhani text-3xl font-bold neon-pink-text">
              {stat.value}
            </div>
            <div className="text-[0.7rem] text-white/40 uppercase tracking-wider mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={() =>
              action.action ? action.action() : setActiveTab(action.tab)
            }
            className="glass-card p-4 flex flex-col items-center gap-2 hover:border-neon-pink/30 transition-colors group"
          >
            <action.icon className="w-5 h-5 text-white/40 group-hover:text-neon-pink transition-colors" />
            <span className="text-xs text-white/60 group-hover:text-white/80 transition-colors">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      {/* Story at a glance */}
      <div className="glass-card p-5 max-w-lg">
        <h3 className="text-xs text-white/50 uppercase tracking-widest mb-4">
          Your Story At a Glance
        </h3>
        {[
          { label: "Couple", value: `${story.coupleName1} & ${story.coupleName2}` },
          { label: "Wedding Date", value: story.weddingDate || "Not set" },
          { label: "Venue", value: story.weddingVenue || "Not set" },
          { label: "Hero Title", value: story.heroTitle || "Not set" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex justify-between items-center py-2.5 border-b border-white/[0.05] last:border-0"
          >
            <span className="text-sm text-white/40">{item.label}</span>
            <span className="text-sm text-white font-medium text-right max-w-[60%] truncate">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
