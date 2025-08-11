"use client";

import { useState, useEffect } from "react";
import { SlideshowPlayer } from "@/components/slideshow/slideshow-player";
import {
  transitions,
  TransitionType,
} from "@/components/transitions";
import { Dropzone } from "@/components/ui/dropzone";
import { TimelineEditor } from "@/components/editor/timeline-editor";
import { PropertiesPanel } from "@/components/editor/properties-panel";
import { AudioPanel } from "@/components/editor/audio-panel";
import { TextOverlayPanel } from "@/components/editor/text-overlay-panel";
import { ExportPanel } from "@/components/editor/export-panel";
import { Slide } from "@/types";
import { exportToVideo } from "@/lib/ffmpeg";
import { useImageStore } from "@/stores/imageStore";

export default function EditorPage() {
  const [transitionType, setTransitionType] = useState<TransitionType>("fade");
  const { slides, addSlides, reorderSlides, updateSlide, clearSlides } =
    useImageStore();
  const [selectedSlide, setSelectedSlide] = useState<Slide | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [textOverlays, setTextOverlays] = useState<string[]>([]);

  useEffect(() => {
    if (slides.length > 0 && !selectedSlide) {
      setSelectedSlide(slides[0]);
    }
    if (slides.length === 0) {
      setSelectedSlide(null);
    }
  }, [slides, selectedSlide]);

  const handleAudioUpload = (file: File) => {
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
  };

  const handleAddText = (text: string) => {
    setTextOverlays([...textOverlays, text]);
  };

  const handleExport = async (format: "mp4" | "webm" | "gif") => {
    try {
      const blob = await exportToVideo(
        slides.map((slide) => slide.src),
        transitionType,
        3 // duration
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `slideshow.${format}`;
      a.click();
    } catch (error) {
      console.error("Error exporting video:", error);
    }
  };

  useEffect(() => {
    // Clean up object URLs on unmount
    return () => {
      clearSlides();
    };
  }, [clearSlides]);

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold">Editor</h1>
      <p className="text-muted-foreground">Main editing interface.</p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Upload Images</h2>
        <div className="mt-4">
          <Dropzone onDrop={addSlides} />
        </div>
      </div>

      <div className="mt-8">
        <label htmlFor="transition-select" className="block mb-2">
          Transition Effect:
        </label>
        <select
          id="transition-select"
          value={transitionType}
          onChange={(e) => setTransitionType(e.target.value as TransitionType)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        >
          {Object.keys(transitions).map((name) => (
            <option key={name} value={name}>
              {name
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-8 w-full aspect-video">
        <SlideshowPlayer
          slides={slides}
          transitionType={transitionType}
          textOverlays={textOverlays}
        />
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Timeline</h2>
        <div className="mt-4">
          <TimelineEditor
            slides={slides}
            onReorder={reorderSlides}
            onSelectSlide={setSelectedSlide}
          />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Properties</h2>
        <div className="mt-4">
          <PropertiesPanel
            selectedSlide={selectedSlide}
            onUpdateSlide={updateSlide}
            transitionType={transitionType}
            onTransitionChange={setTransitionType}
          />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Audio</h2>
        <div className="mt-4">
          <AudioPanel onAudioUpload={handleAudioUpload} audioUrl={audioUrl} />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Text Overlays</h2>
        <div className="mt-4">
          <TextOverlayPanel onAddText={handleAddText} />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Export</h2>
        <div className="mt-4">
          <ExportPanel onExport={handleExport} />
        </div>
      </div>
    </div>
  );
}