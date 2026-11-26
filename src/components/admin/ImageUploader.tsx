
"use client";

import { useRef, useState } from "react";
import { upload } from "@imagekit/next";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}

export default function ImageUploader({
  label,
  value,
  onChange,
  folder = "/youthsvoice/events",
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setProgress(0);

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    setIsUploading(true);

    try {
      const authResponse = await fetch("/api/imagekit-auth", {
        credentials: "same-origin",
      });

      const auth = await authResponse.json();

      if (!authResponse.ok) {
        throw new Error(
          auth.error || "Could not authenticate image upload."
        );
      }

      const result = await upload({
        ...auth,
        file,
        fileName: file.name,
        folder,
        useUniqueFileName: true,
        isPrivateFile: false,

        onProgress: (event) => {
          if (event.total > 0) {
            setProgress(
              Math.round((event.loaded / event.total) * 100)
            );
          }
        },
      });

      if (!result.url) {
        throw new Error("ImageKit did not return an image URL.");
      }

      // Automatically deliver the image as WebP.
      const optimizedUrl = `${result.url}?tr=f-webp,q-90`;

      onChange(optimizedUrl);
      setProgress(100);

    } catch (err) {
      console.error("Image upload failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Image upload failed. Please try again."
      );
    } finally {
      setIsUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        )}
      </div>

      <div className="mb-3 flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        {value ? (
          <img
            src={value}
            alt={label}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-400">
            <ImagePlus className="h-8 w-8" />
            <span className="text-sm">No image selected</span>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="hidden"
      />

      <button
        type="button"
        disabled={isUploading}
        onClick={() => fileInputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#155E4B] px-4 py-2.5 text-sm font-medium text-[#155E4B] transition hover:bg-[#155E4B] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isUploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uploading... {progress}%
          </>
        ) : (
          <>
            <ImagePlus className="h-4 w-4" />
            {value ? "Replace Image" : "Upload Image"}
          </>
        )}
      </button>

      {isUploading && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#155E4B] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && (
        <p className="mt-2 text-xs text-red-600">{error}</p>
      )}

      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste an image URL"
        className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#155E4B] focus:ring-1 focus:ring-[#155E4B]"
      />
    </div>
  );
}
