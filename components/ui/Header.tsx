import { Box, MousePointer2 } from "lucide-react";

export function Header() {
  return (
    <header className="pointer-events-auto flex w-fit flex-col items-start gap-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30 ring-1 ring-white/20">
          <span className="text-sm font-black tracking-tight">3D</span>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight">3D Viewer</h1>
            <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200">
              Assessment
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Multi-model inspection workspace
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="glass-button flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-medium text-zinc-300">
          <Box className="h-4 w-4 text-blue-300" />
          GLB / GLTF / STL
        </div>
        <div className="glass-button flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-medium text-zinc-300">
          <MousePointer2 className="h-4 w-4 text-blue-300" />
          Drag & drop ready
        </div>
      </div>
    </header>
  );
}
