"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { transitions, TransitionType } from "../transitions";
import { Slide } from "@/types";

export function SlideshowPlayer({
  slides,
  duration = 3,
  transitionType = "fade",
  textOverlays = [],
}: SlideshowPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const currentSlideDuration = slides[currentIndex]?.duration ?? duration;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, currentSlideDuration * 1000);

    return () => clearInterval(interval);
  }, [slides, currentIndex, duration]);

  if (slides.length === 0) {
    return <div>No images to display.</div>;
  }

  const currentSlide = slides[currentIndex];
  const currentTransitionType = currentSlide?.transition ?? transitionType;

  const transitionVariantOrFn = transitions[currentTransitionType];
  const transitionVariants =
    typeof transitionVariantOrFn === "function"
      ? transitionVariantOrFn("blue")
      : transitionVariantOrFn;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence initial={false} custom={currentIndex}>
        <motion.div
          key={currentIndex}
          variants={transitionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <Image
            src={currentSlide.src}
            alt={currentSlide.name ?? `Slide ${currentIndex + 1}`}
            fill
            style={{ objectFit: "contain" }}
          />
          {textOverlays.map((text, index) => (
            <div
              key={index}
              className="absolute bottom-10 left-10 text-white text-4xl font-bold"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              {text}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}