"use client";
import { GalleryMedia } from "@/context/StoryContext";
import { useRef } from "react";
import { PhotoIcon, VideoCameraIcon, TrashIcon } from "@heroicons/react/24/outline";

interface Props {
  media: GalleryMedia;
  onUpdate: (src: string, label: string, type: "image" | "video", isBase64: boolean) => void;
  onDelete: () => void;
}

export default function GalleryMediaEditor({ media, onUpdate, onDelete }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const isVideo = media.type === "video";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onUpdate(reader.result as string, media.label, media.type, true);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="glass-card overflow-hidden group">
      {/* Preview area */}
      <div
        className="relative aspect-[4/3] bg-[#0d0d2b] flex items-center justify-center cursor-pointer"
        onClick={() => fileRef.current?.click()}
      >
        {media.src ? (
          isVideo ? (
            <video
              src={media.src}
              className="w-full h-full object-cover"
              muted
            />
          ) : (
            <img
              src={media.src}
              alt={media.label}
              className="w-full h-full object-cover"
            />
          )
        ) : (
          <div className="flex flex-col items-center gap-2 text-white/20">
            {isVideo ? (
              <VideoCameraIcon className="w-8 h-8" />
            ) : (
              <PhotoIcon className="w-8 h-8" />
            )}
            <span className="text-xs">Click to upload</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-neon-pink/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm font-semibold text-white">
            {media.src ? "Change" : "Upload"}
          </span>
        </div>

        {/* Type badge */}
        <div
          className={`absolute top-2 left-2 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider rounded-md ${
            isVideo
              ? "bg-neon-purple/20 text-neon-purple"
              : "bg-neon-pink/15 text-neon-pink"
          }`}
        >
          {isVideo ? "Video" : "Photo"}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept={isVideo ? "video/mp4,video/webm,video/quicktime" : "image/jpeg,image/png,image/webp,image/gif"}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Controls */}
      <div className="p-3">
        <input
          className="dashboard-input text-sm mb-2"
          placeholder="Label (optional)"
          value={media.label}
          onChange={(e) => onUpdate(media.src, e.target.value, media.type, media.isBase64)}
        />
        <button
          onClick={onDelete}
          className="flex items-center gap-1.5 text-xs text-neon-pink/60 hover:text-neon-pink transition-colors"
        >
          <TrashIcon className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
}
