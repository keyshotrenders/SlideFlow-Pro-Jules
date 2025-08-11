"use client";

import { Slide } from "@/types";
import {
  transitions,
  TransitionType,
} from "@/components/transitions";

interface PropertiesPanelProps {
  selectedSlide: Slide | null;
  onUpdateSlide: (id: string, newSlide: Partial<Slide>) => void;
  transitionType: TransitionType; // This is the global fallback
}

export function PropertiesPanel({
  selectedSlide,
  onUpdateSlide,
  transitionType,
}: PropertiesPanelProps) {
  if (!selectedSlide) {
    return (
      <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <p className="text-muted-foreground">
          Select a slide to see its properties
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg space-y-4">
      <h3 className="text-lg font-semibold">
        Slide Properties: {selectedSlide.name}
      </h3>
      <div>
        <label htmlFor="duration-input" className="block mb-2">
          Duration (seconds):
        </label>
        <input
          id="duration-input"
          type="number"
          value={selectedSlide.duration ?? 3}
          onChange={(e) =>
            onUpdateSlide(selectedSlide.id, {
              duration: Number(e.target.value),
            })
          }
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        />
      </div>
      <div>
        <label htmlFor="transition-select" className="block mb-2">
          Transition Effect (this slide):
        </label>
        <select
          id="transition-select"
          value={selectedSlide.transition ?? transitionType}
          onChange={(e) =>
            onUpdateSlide(selectedSlide.id, {
              transition: e.target.value as TransitionType,
            })
          }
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
    </div>
  );
}