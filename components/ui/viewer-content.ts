import {
  Box,
  Camera,
  Eye,
  Maximize2,
  RotateCcw,
  Upload,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cameraViewPresets } from "@/lib/cameraViews";

export const cameraViews = cameraViewPresets.map((preset) => preset.name);

export const sceneStats = [
  { label: "Models", value: "0" },
  { label: "Formats", value: "GLB/STL" },
  { label: "Mode", value: "Orbit" },
];

export const actionItems: Array<{
  label: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    label: "Upload",
    description: "Multiple model import",
    icon: Upload,
  },
  {
    label: "Fit",
    description: "Frame visible models",
    icon: Maximize2,
  },
  {
    label: "Reset",
    description: "Return to isometric",
    icon: RotateCcw,
  },
  {
    label: "Gizmo",
    description: "Orientation helper",
    icon: Camera,
  },
];

export const emptyStateHighlights = [
  {
    label: "GLB / GLTF",
    description: "Preferred for complete scenes",
    icon: Box,
  },
  {
    label: "STL",
    description: "Supported with viewer material",
    icon: Eye,
  },
];
