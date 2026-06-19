import { Box, Eye } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cameraViewPresets } from "@/lib/cameraViews";

export const cameraViews = cameraViewPresets.map((preset) => preset.name);

export const emptyStateHighlights: Array<{
  label: string;
  description: string;
  icon: LucideIcon;
}> = [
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
