"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface TimelineEvent {
  id: string;
  date: string;
  emoji: string;
  event: string;
  desc: string;
  gold?: boolean;
}

export interface GalleryMedia {
  id: string;
  src: string;        // base64 or URL
  label: string;
  type: "image" | "video";
  isBase64: boolean;
}

export interface StoryData {
  coupleName1: string;
  coupleName2: string;
  weddingDate: string;
  weddingVenue: string;
  heroTitle: string;
  heroSubtitle: string;
  timeline: TimelineEvent[];
  gallery: GalleryMedia[];
}

const DEFAULT_STORY: StoryData = {
  coupleName1: "You",
  coupleName2: "Me",
  weddingDate: "2025-06-21",
  weddingVenue: "Santorini, Greece",
  heroTitle: "You & Me Forever",
  heroSubtitle: "Create breathtaking digital proposals & wedding experiences powered by AI.",
  timeline: [
    { id: "1", date: "March 2021", emoji: "💫", event: "First Meet", desc: "Two strangers, one coffee shop, and a book recommendation that changed everything. The universe conspired to bring us together." },
    { id: "2", date: "April 2021", emoji: "🌙", event: "First Date", desc: "Rooftop dinner under a million stars. We talked for six hours and it felt like six minutes. That's when I knew." },
    { id: "3", date: "August 2022", emoji: "✈️", event: "First Trip", desc: "Santorini. Sunsets that painted the sky pink and blue. We got lost and found something even better — each other." },
    { id: "4", date: "December 2024", emoji: "💍", event: "Proposal Day", desc: "Under the Northern Lights in Iceland. Down on one knee. One question. One answer that changed everything forever.", gold: true },
  ],
  gallery: [
    { id: "g1", src: "", label: "Our Story", type: "image", isBase64: false },
    { id: "g2", src: "", label: "Santorini", type: "image", isBase64: false },
    { id: "g3", src: "", label: "The Ring", type: "image", isBase64: false },
    { id: "g4", src: "", label: "First Date", type: "image", isBase64: false },
    { id: "g5", src: "", label: "Adventures", type: "image", isBase64: false },
    { id: "g6", src: "", label: "Celebration", type: "image", isBase64: false },
  ],
};

interface StoryContextType {
  story: StoryData;
  updateStory: (data: Partial<StoryData>) => void;
  updateTimelineEvent: (id: string, data: Partial<TimelineEvent>) => void;
  addTimelineEvent: () => void;
  deleteTimelineEvent: (id: string) => void;
  updateGalleryMedia: (id: string, src: string, label: string, type: "image" | "video", isBase64: boolean) => void;
  addGalleryMedia: (type: "image" | "video") => void;
  deleteGalleryMedia: (id: string) => void;
  resetStory: () => void;
}

const StoryContext = createContext<StoryContextType | null>(null);

export function StoryProvider({ children }: { children: ReactNode }) {
  const [story, setStory] = useState<StoryData>(DEFAULT_STORY);

  useEffect(() => {
    const saved = localStorage.getItem("forever_ai_story");
    if (saved) {
      try { setStory(JSON.parse(saved)); } catch { /* ignore */ }
    }
  }, []);

  const save = (data: StoryData) => {
    setStory(data);
    // Videos can be large — store without base64 videos if too big
    try {
      localStorage.setItem("forever_ai_story", JSON.stringify(data));
    } catch {
      // If storage quota exceeded (large videos), store without video src
      const stripped = {
        ...data,
        gallery: data.gallery.map((g) =>
          g.type === "video" && g.isBase64 ? { ...g, src: "", isBase64: false } : g
        ),
      };
      localStorage.setItem("forever_ai_story", JSON.stringify(stripped));
      setStory(stripped);
    }
  };

  const updateStory = (data: Partial<StoryData>) => save({ ...story, ...data });

  const updateTimelineEvent = (id: string, data: Partial<TimelineEvent>) =>
    save({ ...story, timeline: story.timeline.map((e) => (e.id === id ? { ...e, ...data } : e)) });

  const addTimelineEvent = () => {
    const newEvent: TimelineEvent = { id: Date.now().toString(), date: "New Date", emoji: "💕", event: "New Moment", desc: "Describe this beautiful moment..." };
    save({ ...story, timeline: [...story.timeline, newEvent] });
  };

  const deleteTimelineEvent = (id: string) =>
    save({ ...story, timeline: story.timeline.filter((e) => e.id !== id) });

  const updateGalleryMedia = (id: string, src: string, label: string, type: "image" | "video", isBase64: boolean) =>
    save({ ...story, gallery: story.gallery.map((g) => (g.id === id ? { ...g, src, label, type, isBase64 } : g)) });

  const addGalleryMedia = (type: "image" | "video") => {
    const newMedia: GalleryMedia = { id: Date.now().toString(), src: "", label: type === "video" ? "Our Video" : "New Photo", type, isBase64: false };
    save({ ...story, gallery: [...story.gallery, newMedia] });
  };

  const deleteGalleryMedia = (id: string) =>
    save({ ...story, gallery: story.gallery.filter((g) => g.id !== id) });

  const resetStory = () => save(DEFAULT_STORY);

  return (
    <StoryContext.Provider value={{ story, updateStory, updateTimelineEvent, addTimelineEvent, deleteTimelineEvent, updateGalleryMedia, addGalleryMedia, deleteGalleryMedia, resetStory }}>
      {children}
    </StoryContext.Provider>
  );
}

export function useStory() {
  const ctx = useContext(StoryContext);
  if (!ctx) throw new Error("useStory must be used within StoryProvider");
  return ctx;
}
