"use client";
import { TimelineEvent } from "@/context/StoryContext";

interface Props {
  event: TimelineEvent;
  index: number;
  onUpdate: (data: Partial<TimelineEvent>) => void;
  onDelete: () => void;
}

export default function TimelineEventEditor({
  event,
  index,
  onUpdate,
  onDelete,
}: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[0.7rem] text-white/30 uppercase tracking-wider">
          Moment #{index + 1}
        </span>
        <button
          onClick={onDelete}
          className="text-xs text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded-lg px-3 py-1 hover:bg-neon-pink/20 transition-colors"
        >
          Delete
        </button>
      </div>

      <div className="grid grid-cols-[80px_1fr_1fr] gap-3 mb-3">
        <div>
          <label className="dashboard-label">Emoji</label>
          <input
            className="dashboard-input text-center text-xl"
            value={event.emoji}
            onChange={(e) => onUpdate({ emoji: e.target.value })}
            maxLength={2}
          />
        </div>
        <div>
          <label className="dashboard-label">Date</label>
          <input
            className="dashboard-input"
            value={event.date}
            onChange={(e) => onUpdate({ date: e.target.value })}
            placeholder="e.g. Jan 2024"
          />
        </div>
        <div>
          <label className="dashboard-label">Event Title</label>
          <input
            className="dashboard-input"
            value={event.event}
            onChange={(e) => onUpdate({ event: e.target.value })}
            placeholder="e.g. First Date"
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="dashboard-label">Description</label>
        <textarea
          className="dashboard-input resize-none"
          rows={2}
          value={event.desc}
          onChange={(e) => onUpdate({ desc: e.target.value })}
          placeholder="Tell the story..."
        />
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={event.gold || false}
          onChange={(e) => onUpdate({ gold: e.target.checked })}
          className="w-4 h-4 rounded accent-neon-gold"
        />
        <span className="text-xs text-white/40">
          Highlight as golden moment
        </span>
      </label>
    </div>
  );
}
