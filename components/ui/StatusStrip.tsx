"use client";

import { Activity, Box, FileType, Orbit } from "lucide-react";
import { useViewerStore } from "@/store/viewerStore";

export function StatusStrip() {
  const models = useViewerStore((state) => state.models);
  const loadedModels = models.filter((model) => model.status === "loaded");
  const visibleModels = loadedModels.filter((model) => model.visible);
  const formats = [
    ...new Set(visibleModels.map((model) => model.format.toUpperCase())),
  ];
  const sceneStats = [
    { label: "Visible", value: `${visibleModels.length}/${loadedModels.length}`, icon: Box },
    {
      label: "Formats",
      value: formats.length > 0 ? formats.join("/") : "GLB/STL",
      icon: FileType,
    },
    { label: "Mode", value: "Orbit", icon: Orbit },
  ];

  return (
    <div className="glass-panel pointer-events-auto absolute bottom-6 left-6 hidden rounded-[1.5rem] p-2 xl:block">
      <div className="flex items-center gap-1.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
          <Activity className="h-5 w-5" />
        </div>
        {sceneStats.map((stat) => (
          <div
            className="flex h-10 items-center gap-2 rounded-2xl bg-white/[0.03] px-3"
            key={stat.label}
            title={stat.label}
          >
            <stat.icon className="h-4 w-4 text-zinc-500" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.14em] text-zinc-600">
                {stat.label}
              </p>
              <p className="text-[11px] font-semibold text-zinc-300">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
