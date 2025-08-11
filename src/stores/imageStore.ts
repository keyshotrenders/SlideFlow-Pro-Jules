import { create } from "zustand";
import { Slide } from "@/types";
import { devtools } from "zustand/middleware";

interface ImageState {
  slides: Slide[];
  addSlides: (files: File[]) => void;
  removeSlide: (id: string) => void;
  reorderSlides: (slides: Slide[]) => void;
  updateSlide: (id: string, newSlide: Partial<Slide>) => void;
  clearSlides: () => void;
}

export const useImageStore = create<ImageState>()(
  devtools((set) => ({
    slides: [],
    addSlides: (files) => {
      const newSlides: Slide[] = files.map((file) => ({
        id: crypto.randomUUID(),
        src: URL.createObjectURL(file),
        name: file.name,
        file,
      }));
      set((state) => ({ slides: [...state.slides, ...newSlides] }), false, "addSlides");
    },
    removeSlide: (id) => {
      set(
        (state) => ({
          slides: state.slides.filter((slide) => {
            if (slide.id === id) {
              URL.revokeObjectURL(slide.src);
              return false;
            }
            return true;
          }),
        }),
        false,
        "removeSlide"
      );
    },
    reorderSlides: (slides) => {
      set({ slides }, false, "reorderSlides");
    },
    updateSlide: (id, newSlideData) => {
      set(
        (state) => ({
          slides: state.slides.map((slide) =>
            slide.id === id ? { ...slide, ...newSlideData } : slide
          ),
        }),
        false,
        "updateSlide"
      );
    },
    clearSlides: () => {
      set(
        (state) => {
          state.slides.forEach((slide) => URL.revokeObjectURL(slide.src));
          return { slides: [] };
        },
        false,
        "clearSlides"
      );
    },
  }))
);
