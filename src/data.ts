import {
  AudioLines,
  FolderSync,
  ListMusic,
  Tags,
  Volume2,
  type LucideIcon,
} from "lucide-react";

export interface TranslatedTool {
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  meta: string;
}

export interface Tool extends TranslatedTool {
  id: string;
  icon: LucideIcon;
}

export const TOOL_DEFS: Array<{ id: string; icon: LucideIcon }> = [
  { id: "organizer", icon: FolderSync },
  { id: "spectrum", icon: AudioLines },
  { id: "tagfix", icon: Tags },
  { id: "normalizer", icon: Volume2 },
  { id: "rekordbox", icon: ListMusic },
];

// Installers live in GitHub Releases on this repo under fixed names, uploaded by
// beat-encoder-docs/release/11-publish-installers.sh; "latest" follows the newest
// release. Order matches closing.platforms in the locale files (macOS, Windows).
const DOWNLOADS =
  "https://github.com/beat-encoder/beat-encoder.github.io/releases/latest/download";

export const PLATFORM_DOWNLOADS = [
  [
    { label: "Apple Silicon", href: `${DOWNLOADS}/beat-encoder-mac-arm64.dmg` },
    { label: "Intel x64", href: `${DOWNLOADS}/beat-encoder-mac-x64.dmg` },
  ],
  [
    { label: "Intel x64", href: `${DOWNLOADS}/beat-encoder-windows-x64-setup.exe` },
    { label: "ARM64", href: `${DOWNLOADS}/beat-encoder-windows-arm64-setup.exe` },
  ],
];

// The Microsoft Store listing (Store ID 9PBJ81LT9LRB). The Store installs the
// right architecture and keeps the app updated, so it sits beside the installers.
export const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9PBJ81LT9LRB";
