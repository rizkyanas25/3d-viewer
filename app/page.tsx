import { Box, Layers3, Upload } from "lucide-react";

const cameraViews = ["Front", "Back", "Left", "Right", "Top", "Bottom", "Isometric"];

export default function Home() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-zinc-950 text-white">
      <section className="absolute inset-0">
        <div className="flex h-full w-full items-center justify-center">
          <div className="glass-panel flex max-w-md flex-col items-center rounded-[2rem] p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30">
              <Box className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">3D Viewer Foundation</h1>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Next.js, TypeScript, Tailwind, and Three.js dependencies are ready.
              The interactive viewer canvas lands in the next phases.
            </p>
          </div>
        </div>
      </section>

      <header className="pointer-events-none absolute left-6 top-6 z-10">
        <div className="pointer-events-auto flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/25">
            <span className="text-sm font-black">3D</span>
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">3D Viewer</h2>
            <p className="text-xs text-zinc-400">Multi-model inspection workspace</p>
          </div>
        </div>
      </header>

      <aside className="glass-panel pointer-events-auto absolute bottom-32 right-6 top-6 z-10 flex w-80 flex-col rounded-[2rem]">
        <div className="flex items-center gap-3 border-b border-white/10 p-4">
          <Layers3 className="h-5 w-5 text-blue-400" />
          <h2 className="text-sm font-semibold tracking-wide">Loaded Models</h2>
          <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-zinc-400">
            0
          </span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-zinc-500">
          <Upload className="mb-3 h-8 w-8 opacity-40" />
          <p className="text-xs font-medium uppercase tracking-[0.2em]">No models loaded</p>
          <p className="mt-2 text-xs leading-5">
            Upload controls and drag-and-drop support arrive in the model loading phase.
          </p>
        </div>
      </aside>

      <nav className="glass-panel pointer-events-auto absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-[1.75rem] p-2">
        {cameraViews.map((view) => (
          <button
            key={view}
            className="rounded-2xl px-4 py-3 text-xs font-semibold text-zinc-400 transition hover:bg-white/10 hover:text-white"
            type="button"
          >
            {view}
          </button>
        ))}
      </nav>
    </main>
  );
}
