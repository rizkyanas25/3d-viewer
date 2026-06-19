import { Box } from "lucide-react";
import { emptyStateHighlights } from "./viewer-content";

export function ScenePlaceholder() {
  return (
    <section className="absolute inset-0 flex items-center justify-center px-8">
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_top,black,transparent)]" />

      <div className="viewer-card glass-panel relative flex max-w-lg flex-col items-center rounded-[2.25rem] p-7 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-xl shadow-blue-600/30 ring-1 ring-white/20">
          <Box className="h-8 w-8" />
        </div>

        <p className="mb-3 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
          Viewer Shell Ready
        </p>
        <h2 className="max-w-md text-3xl font-bold tracking-tight">
          Drop models into a polished inspection scene.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
          Upload or drag multiple model files into the viewport. Camera presets,
          fit-to-view, and orientation controls are ready for inspection.
        </p>

        <div className="mt-7 grid w-full gap-3 sm:grid-cols-2">
          {emptyStateHighlights.map((item) => (
            <div
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left"
              key={item.label}
            >
              <item.icon className="mb-3 h-5 w-5 text-blue-300" />
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="mt-1 text-xs leading-5 text-zinc-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
