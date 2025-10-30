import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function for merging Tailwind + conditional classes
 * Works with NativeWind in React Native too
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
