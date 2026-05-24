"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type Tab = "overview" | "couple" | "timeline" | "gallery" | "settings";

interface DashboardContextType {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  previewOpen: boolean;
  togglePreview: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <DashboardContext.Provider
      value={{
        activeTab,
        setActiveTab,
        sidebarOpen,
        toggleSidebar: () => setSidebarOpen((p) => !p),
        closeSidebar: () => setSidebarOpen(false),
        previewOpen,
        togglePreview: () => setPreviewOpen((p) => !p),
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
