"use client";
import { useStory } from "@/context/StoryContext";
import { AnimatePresence, motion } from "framer-motion";
import TimelineEventEditor from "./TimelineEventEditor";
import { PlusCircleIcon } from "@heroicons/react/24/outline";

export default function TimelineTab() {
  const { story, updateTimelineEvent, addTimelineEvent, deleteTimelineEvent } =
    useStory();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-cormorant text-2xl lg:text-3xl font-light">
          Our Timeline
        </h1>
        <button
          onClick={addTimelineEvent}
          className="flex items-center gap-2 text-sm text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded-xl px-4 py-2 hover:bg-neon-pink/20 transition-colors"
        >
          <PlusCircleIcon className="w-4 h-4" />
          Add Moment
        </button>
      </div>

      <div className="max-w-2xl space-y-4">
        <AnimatePresence>
          {story.timeline.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <TimelineEventEditor
                event={event}
                index={i}
                onUpdate={(data) => updateTimelineEvent(event.id, data)}
                onDelete={() => deleteTimelineEvent(event.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {story.timeline.length === 0 && (
          <div className="text-center py-12 text-white/30">
            <p className="text-sm mb-2">No moments yet</p>
            <button
              onClick={addTimelineEvent}
              className="text-xs text-neon-pink hover:underline"
            >
              Add your first moment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
