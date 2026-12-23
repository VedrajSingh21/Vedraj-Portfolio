import { createContext, useContext, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (callback: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
export const useSystemReducedMotion = () => useSyncExternalStore(
  subscribe, () => window.matchMedia(QUERY).matches, () => false
);
export const MotionEnabledContext = createContext(true);
export const useMotionEnabled = () => useContext(MotionEnabledContext);

