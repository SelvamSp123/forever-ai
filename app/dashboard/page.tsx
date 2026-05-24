"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useDashboard } from "@/context/DashboardContext";
import OverviewTab from "@/components/dashboard/OverviewTab";
import CoupleInfoTab from "@/components/dashboard/CoupleInfoTab";
import TimelineTab from "@/components/dashboard/TimelineTab";
import GalleryTab from "@/components/dashboard/GalleryTab";
import SettingsTab from "@/components/dashboard/SettingsTab";

const tabs = {
  overview: OverviewTab,
  couple: CoupleInfoTab,
  timeline: TimelineTab,
  gallery: GalleryTab,
  settings: SettingsTab,
};

export default function UserDashboard() {
  const { activeTab } = useDashboard();
  const ActiveComponent = tabs[activeTab];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.2 }}
      >
        <ActiveComponent />
      </motion.div>
    </AnimatePresence>
  );
}
