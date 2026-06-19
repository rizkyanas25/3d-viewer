"use client";

import { Activity, Cpu, Orbit } from "lucide-react";
import { useViewerStore } from "@/store/viewerStore";

export function StatusStrip() {
  const models = useViewerStore((state) => state.models);
  const loadedModels = models.filter((model) => model.status === "loaded");
  const formats = [...new Set(loadedModels.map((model) => model.format.toUpperCase()))];
  const sceneStats = [
    { label: "Models", value: `${loadedModels.length}` },
    { label: "Formats", value: formats.length > 0 ? formats.join("/") : "GLB/STL" },
    { label: "Mode", value: "Orbit" },
  ];

  return (
    <div className="glass-panel pointer-events-auto absolute bottom-8 left-6 hidden rounded-[1.75rem] p-2 lg:block">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
          <Activity className="h-5 w-5" />
        </div>
        <div className="flex divide-x divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          {sceneStats.map((stat) => (
            <div className="px-4 py-2" key={stat.label}>
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-zinc-300">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        <div className="hidden h-10 items-center gap-2 rounded-2xl bg-white/[0.03] px-3 text-xs text-zinc-500 xl:flex">
          <Orbit className="h-4 w-4" />
          Orbit-ready
        </div>
        <div className="hidden h-10 items-center gap-2 rounded-2xl bg-white/[0.03] px-3 text-xs text-zinc-500 2xl:flex">
          <Cpu className="h-4 w-4" />
          Client-side viewer
        </div>
      </div>
    </div>
  );
}
