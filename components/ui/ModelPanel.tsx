import { Box, CheckSquare, Info, Layers3, Upload, X } from "lucide-react";
import { emptyStateHighlights } from "./viewer-content";

const placeholderModels = [
  { name: "Upload queue", type: "Ready", active: true },
  { name: "Visibility controls", type: "Phase 4", active: false },
  { name: "Delete actions", type: "Phase 4", active: false },
];

export function ModelPanel() {
  return (
    <aside className="glass-panel pointer-events-auto absolute bottom-32 right-6 top-6 flex w-80 flex-col overflow-hidden rounded-[2rem]">
      <div className="flex items-center gap-3 border-b border-white/10 p-4">
        <div className="rounded-xl bg-blue-500/10 p-2 text-blue-300">
          <Layers3 className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide">Loaded Models</h2>
          <p className="text-[11px] text-zinc-500">Scene object manager</p>
        </div>
        <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-zinc-400">
          0
        </span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {placeholderModels.map((model) => (
          <button
            className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl p-3 text-left transition ${
              model.active
                ? "bg-blue-500/15 text-white ring-1 ring-blue-400/30"
                : "text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-300"
            }`}
            key={model.name}
            type="button"
          >
            <Box className="relative z-10 h-4 w-4" />
            <div className="relative z-10 min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{model.name}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                {model.type}
              </p>
            </div>
            {model.active ? (
              <CheckSquare className="relative z-10 h-4 w-4 text-blue-300" />
            ) : (
              <X className="relative z-10 h-4 w-4 opacity-30" />
            )}
          </button>
        ))}
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Info className="h-4 w-4 text-blue-300" />
            Import Targets
          </div>
          <div className="space-y-3">
            {emptyStateHighlights.map((item) => (
              <div className="flex items-start gap-3" key={item.label}>
                <item.icon className="mt-0.5 h-4 w-4 text-zinc-500" />
                <div>
                  <p className="text-xs font-medium text-zinc-300">
                    {item.label}
                  </p>
                  <p className="text-[11px] leading-4 text-zinc-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
          type="button"
        >
          <Upload className="h-4 w-4" />
          Choose model files
        </button>
      </div>
    </aside>
  );
}
