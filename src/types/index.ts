import { Transition } from "./transitions";

export interface Slide {
  id: string;
  src: string;
  duration?: number;
  transition?: Transition;
  name?: string;
  file?: File;
}