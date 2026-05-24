"use client";
import { useDashboard } from "@/context/DashboardContext";
import {
  HeartIcon,
  UserGroupIcon,
  CalendarDaysIcon,
  PhotoIcon,
  Cog6ToothIcon,
  XMarkIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

type Tab = "overview" | "couple" | "timeline" | "gallery" | "settings";

const navItems: { tab: Tab; label: string; icon: React.ElementType }[] = [
  { tab: "overview", label: "Overview", icon: HeartIcon },
  { tab: "couple", label: "Couple Info", icon: UserGroupIcon },
  { tab: "timeline", label: "Our Timeline", icon: CalendarDaysIcon },
  { tab: "gallery", label: "Gallery & Videos", icon: PhotoIcon },
  { tab: "settings", label: "Settings", icon: Cog6ToothIcon },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, sidebarOpen, closeSidebar, togglePreview } =
    useDashboard();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 z-40 w-72 bg-[#080818] border-r border-white/[0.07] pt-20 p-4 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={closeSidebar}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/[0.06]"
        >
          <XMarkIcon className="w-5 h-5 text-white/50" />
        </button>
        <NavList
          activeTab={activeTab}
          onSelect={(tab) => {
            setActiveTab(tab);
            closeSidebar();
          }}
        />
        <PreviewButton onClick={togglePreview} />
      </aside>

      {/* Tablet icon rail */}
      <aside className="hidden md:flex md:flex-col md:w-16 md:shrink-0 sticky top-16 h-[calc(100vh-4rem)] bg-[#080818]/60 border-r border-white/[0.07] py-4 items-center gap-1">
        {navItems.map(({ tab, icon: Icon }) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
              activeTab === tab
                ? "bg-neon-pink/12 text-neon-pink"
                : "text-white/40 hover:bg-white/[0.04] hover:text-white/70"
            }`}
            title={navItems.find((n) => n.tab === tab)?.label}
          >
            <Icon className="w-5 h-5" />
            {activeTab === tab && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r bg-neon-pink" />
            )}
          </button>
        ))}
        <div className="mt-auto">
          <button
            onClick={togglePreview}
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/[0.04] hover:text-white/70 transition-all"
            title="Toggle preview"
          >
            <EyeIcon className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Desktop full sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 sticky top-16 h-[calc(100vh-4rem)] bg-[#080818]/60 border-r border-white/[0.07] p-4 overflow-y-auto">
        <NavList activeTab={activeTab} onSelect={setActiveTab} />
        <PreviewButton onClick={togglePreview} />
      </aside>
    </>
  );
}

function NavList({
  activeTab,
  onSelect,
}: {
  activeTab: Tab;
  onSelect: (tab: Tab) => void;
}) {
  return (
    <nav className="flex flex-col gap-1">
      {navItems.map(({ tab, label, icon: Icon }) => (
        <button
          key={tab}
          onClick={() => onSelect(tab)}
          className={`sidebar-nav-btn ${activeTab === tab ? "active" : ""}`}
        >
          <Icon className="w-5 h-5 shrink-0" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function PreviewButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="mt-auto pt-4">
      <button
        onClick={onClick}
        className="w-full p-3 rounded-xl bg-neon-pink/[0.06] border border-neon-pink/15 text-sm text-neon-pink/80 hover:bg-neon-pink/10 transition-colors flex items-center justify-center gap-2"
      >
        <EyeIcon className="w-4 h-4" />
        Preview Story
      </button>
    </div>
  );
}
