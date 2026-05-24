"use client";
import { useStory } from "@/context/StoryContext";
import { useState } from "react";

export default function CoupleInfoTab() {
  const { story, updateStory } = useStory();
  const [saved, setSaved] = useState(false);

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const fields = [
    { key: "coupleName1" as const, label: "Partner 1 Name", placeholder: "e.g. Sarah" },
    { key: "coupleName2" as const, label: "Partner 2 Name", placeholder: "e.g. James" },
    { key: "weddingDate" as const, label: "Wedding Date", type: "date" },
    { key: "weddingVenue" as const, label: "Wedding Venue", placeholder: "e.g. Santorini, Greece" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-cormorant text-2xl lg:text-3xl font-light">
          Couple Info
        </h1>
        {saved && (
          <span className="text-xs text-neon-blue animate-fadeInUp">
            Saved!
          </span>
        )}
      </div>

      <div className="max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="dashboard-label">{field.label}</label>
              <input
                className="dashboard-input"
                type={field.type || "text"}
                placeholder={field.placeholder}
                value={story[field.key] || ""}
                onChange={(e) => {
                  updateStory({ [field.key]: e.target.value });
                  showSaved();
                }}
              />
            </div>
          ))}
        </div>

        <div className="mb-4">
          <label className="dashboard-label">Hero Title</label>
          <input
            className="dashboard-input"
            placeholder="e.g. You & Me Forever"
            value={story.heroTitle}
            onChange={(e) => {
              updateStory({ heroTitle: e.target.value });
              showSaved();
            }}
          />
        </div>

        <div className="mb-6">
          <label className="dashboard-label">Hero Subtitle</label>
          <textarea
            className="dashboard-input resize-none"
            rows={3}
            placeholder="A short romantic tagline..."
            value={story.heroSubtitle}
            onChange={(e) => {
              updateStory({ heroSubtitle: e.target.value });
              showSaved();
            }}
          />
        </div>

        {/* Mini preview */}
        <div className="p-5 rounded-2xl bg-neon-pink/[0.04] border border-neon-pink/15">
          <h3 className="text-xs text-white/40 uppercase tracking-widest mb-3">
            Hero Preview
          </h3>
          <h2 className="font-cormorant text-xl font-light text-white mb-1">
            {story.heroTitle || "Your Title"}
          </h2>
          <p className="neon-pink-text font-cormorant text-sm italic">
            {story.coupleName1} & {story.coupleName2}
          </p>
          <p className="text-white/40 text-xs mt-2">
            {story.heroSubtitle || "Your subtitle will appear here..."}
          </p>
        </div>
      </div>
    </div>
  );
}
