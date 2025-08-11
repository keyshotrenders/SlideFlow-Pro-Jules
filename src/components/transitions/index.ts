import { Variants } from "framer-motion";
import {
  slideVariants,
  slideUpVariants,
  slideDownVariants,
  diagonalSlideVariants,
} from "./slide";
import {
  zoomInVariants,
  zoomOutVariants,
  kenBurnsVariants,
  scaleRotateVariants,
  bounceZoomVariants,
} from "./zoom";
import {
  rotateClockVariants,
  rotateCounterVariants,
  flipHorizontalVariants,
  flipVerticalVariants,
  cubeRotateVariants,
  cardFlipVariants,
} from "./rotation";
import {
  wipeLeftVariants,
  wipeRightVariants,
  wipeUpVariants,
  wipeDownVariants,
  circularWipeVariants,
  starWipeVariants,
  heartWipeVariants,
  diamondWipeVariants,
} from "./wipe";
import {
  splitHorizontalVariants,
  splitVerticalVariants,
  splitDiagonalVariants,
  barnDoorVariants,
  irisInVariants,
  irisOutVariants,
} from "./split";
import {
  glitchVariants,
  pixelateVariants,
  mosaicVariants,
  rippleVariants,
  shatterVariants,
  morphVariants,
  particleExplosionVariants,
  liquidVariants,
  origamiVariants,
  hologramVariants,
} from "./modern";
import {
  fadeToBlackVariants,
  fadeToWhiteVariants,
  fadeWithScaleVariants,
  fadeWithBlurVariants,
  radialFadeVariants,
  directionalFadeVariants,
  colorFadeVariants,
} from "./fade";
import { pushLeftVariants, pushRightVariants } from "./push";

export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

export const transitions: Record<string, Variants | ((color: string) => Variants)> = {
  fade: fadeVariants,
  "fade-to-black": fadeToBlackVariants,
  "fade-to-white": fadeToWhiteVariants,
  "fade-with-scale": fadeWithScaleVariants,
  "fade-with-blur": fadeWithBlurVariants,
  "radial-fade": radialFadeVariants,
  "directional-fade": directionalFadeVariants,
  "color-fade": colorFadeVariants("blue"), // Default color
  slide: slideVariants,
  "slide-up": slideUpVariants,
  "slide-down": slideDownVariants,
  "diagonal-slide": diagonalSlideVariants,
  "push-left": pushLeftVariants,
  "push-right": pushRightVariants,
  "zoom-in": zoomInVariants,
  "zoom-out": zoomOutVariants,
  "ken-burns": kenBurnsVariants,
  "scale-rotate": scaleRotateVariants,
  "bounce-zoom": bounceZoomVariants,
  "rotate-clock": rotateClockVariants,
  "rotate-counter": rotateCounterVariants,
  "flip-horizontal": flipHorizontalVariants,
  "flip-vertical": flipVerticalVariants,
  "cube-rotate": cubeRotateVariants,
  "card-flip": cardFlipVariants,
  "wipe-left": wipeLeftVariants,
  "wipe-right": wipeRightVariants,
  "wipe-up": wipeUpVariants,
  "wipe-down": wipeDownVariants,
  "circular-wipe": circularWipeVariants,
  "star-wipe": starWipeVariants,
  "heart-wipe": heartWipeVariants,
  "diamond-wipe": diamondWipeVariants,
  "split-horizontal": splitHorizontalVariants,
  "split-vertical": splitVerticalVariants,
  "split-diagonal": splitDiagonalVariants,
  "barn-door": barnDoorVariants,
  "iris-in": irisInVariants,
  "iris-out": irisOutVariants,
  glitch: glitchVariants,
  pixelate: pixelateVariants,
  mosaic: mosaicVariants,
  ripple: rippleVariants,
  shatter: shatterVariants,
  morph: morphVariants,
  "particle-explosion": particleExplosionVariants,
  liquid: liquidVariants,
  origami: origamiVariants,
  hologram: hologramVariants,
};

export type TransitionType = keyof typeof transitions;
