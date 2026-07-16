import React, { useState, useRef } from "react";
import { Upload, X, Check, Image as ImageIcon, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UploadManagerProps {
  onUploadComplete: (url: string) => void;
  token?: string;
}

export default function UploadManager({ onUploadComplete, token }: UploadManagerProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file.");
      return;
    }

    setUploading(true);
    setError(null);
    setProgress(10);

    try {
      // Step 1: Read file as base64
      const reader = new FileReader();
      
      const fileLoaded = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Error reading file"));
      });
      
      reader.readAsDataURL(file);
      const base64Data = await fileLoaded;
      
      setProgress(40);

      // Simulate a luxury-brand ultra-smooth progress step
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Step 2: POST base64 to server
      const response = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "Bearer glasses_token_2026",
        },
        body: JSON.stringify({
          name: file.name,
          data: base64Data,
        }),
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        throw new Error("Failed to upload image to server.");
      }

      const result = await response.json();
      setProgress(100);

      // Smooth finish
      setTimeout(() => {
        onUploadComplete(result.url);
        setUploading(false);
        setProgress(0);
      }, 500);

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setUploading(false);
      setProgress(0);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
        className={`relative border border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
          dragActive
            ? "border-neutral-900 bg-neutral-50 scale-[0.99]"
            : "border-neutral-200 hover:border-neutral-400 bg-neutral-50/50"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
          disabled={uploading}
        />

        <AnimatePresence mode="wait">
          {uploading ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center w-full max-w-xs"
            >
              <Loader2 className="w-8 h-8 text-neutral-900 animate-spin stroke-[1.5] mb-4" />
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden mb-2">
                <motion.div
                  className="bg-neutral-900 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
              <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase font-mono">
                Uploading: {progress}%
              </span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-full bg-white border border-neutral-100 shadow-sm flex items-center justify-center mb-4 text-neutral-500">
                <Upload className="w-5 h-5 stroke-[1.5]" />
              </div>
              <p className="text-xs font-bold tracking-widest text-neutral-900 uppercase">
                Drag & Drop Product Image
              </p>
              <p className="text-[10px] text-neutral-400 tracking-wider uppercase mt-1">
                or click to browse local files
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <p className="text-[10px] font-bold tracking-wider text-red-500 uppercase font-mono mt-2">
          ERROR: {error}
        </p>
      )}
    </div>
  );
}
