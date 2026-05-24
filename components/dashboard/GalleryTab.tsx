"use client";
import { useStory } from "@/context/StoryContext";
import GalleryMediaEditor from "./GalleryMediaEditor";
import { PhotoIcon, VideoCameraIcon } from "@heroicons/react/24/outline";

export default function GalleryTab() {
  const { story, updateGalleryMedia, addGalleryMedia, deleteGalleryMedia } =
    useStory();

  return (
    <div>
      <div className="flex items-center justify-between mb-2 flex-wrap gap-3">
        <h1 className="font-cormorant text-2xl lg:text-3xl font-light">
          Gallery & Videos
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => addGalleryMedia("image")}
            className="flex items-center gap-2 text-sm text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded-xl px-4 py-2 hover:bg-neon-pink/20 transition-colors"
          >
            <PhotoIcon className="w-4 h-4" />
            Add Photo
          </button>
          <button
            onClick={() => addGalleryMedia("video")}
            className="flex items-center gap-2 text-sm text-neon-purple bg-neon-purple/10 border border-neon-purple/20 rounded-xl px-4 py-2 hover:bg-neon-purple/20 transition-colors"
          >
            <VideoCameraIcon className="w-4 h-4" />
            Add Video
          </button>
        </div>
      </div>

      <p className="text-xs text-white/30 mb-6">
        Media is stored in your browser. Large videos may be automatically
        optimized to fit storage limits.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {story.gallery.map((media) => (
          <GalleryMediaEditor
            key={media.id}
            media={media}
            onUpdate={(src, label, type, isBase64) =>
              updateGalleryMedia(media.id, src, label, type, isBase64)
            }
            onDelete={() => deleteGalleryMedia(media.id)}
          />
        ))}
      </div>

      {story.gallery.length === 0 && (
        <div className="text-center py-12 text-white/30">
          <p className="text-sm">No media added yet</p>
        </div>
      )}
    </div>
  );
}
