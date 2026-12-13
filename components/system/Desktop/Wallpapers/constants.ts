import {
  type WallpaperFunc,
  type WallpaperMenuItem,
} from "components/system/Desktop/Wallpapers/types";
import { type WallpaperFit } from "contexts/session/types";

export const bgPositionSize: Record<WallpaperFit, string> = {
  center: "center center",
  fill: "center center / cover",
  fit: "center center / contain",
  stretch: "center center / 100% 100%",
  tile: "50% 50%",
};

export const WALLPAPER_PATHS: Record<
  string,
  () => Promise<{ default: WallpaperFunc; libs?: string[] }>
> = {
};

export const WALLPAPER_WORKERS: Record<string, () => Worker> = {
};

export const WALLPAPER_WORKER_NAMES = Object.keys(WALLPAPER_WORKERS);

export const REDUCED_MOTION_PERCENT = 0.1;

export const WALLPAPER_MENU: WallpaperMenuItem[] = [
  {
    hasAlt: false,
    id: "WINDOWS_10_HERO",
    name: "Windows 10 Hero",
  },
  {
    id: "ART_INSTITUTE_OF_CHICAGO",
    name: "Art Institute of Chicago",
  },
  {
    id: "LOREM_PICSUM",
    name: "Lorem Picsum",
  },
  {
    id: "MET_MUSEUM",
    name: "Metropolitan Museum of Art",
  },
  {
    id: "APOD",
    name: "NASA APOD",
  },
  {
    id: "SLIDESHOW",
    name: "Picture Slideshow",
  },
];

export const BASE_CANVAS_SELECTOR = ":scope > canvas:not(#desktop-fly)";

export const BASE_VIDEO_SELECTOR = ":scope > video";

export const STABLE_DIFFUSION_DELAY_IN_MIN = 10;

export const PRELOAD_ID = "preloadWallpaper";

export const MAX_RETRIES = 5;
