"use client";

import { Maximize2, RefreshCw, RotateCcw } from "lucide-react";
import { useViewerStore } from "@/store/viewerStore";
import { cameraViews } from "./viewer-content";

export function CameraToolbar() {
  const activeCameraView = useViewerStore((state) => state.activeCameraView);
  const requestCameraView = useViewerStore((state) => state.requestCameraView);
  const requestFitToView = useViewerStore((state) => state.requestFitToView);
  const requestResetCamera = useViewerStore((state) => state.requestResetCamera);
  const requestResetView = useViewerStore((state) => state.requestResetView);

  return (
    <nav className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center justify-center">
      <div className="glass-panel flex items-center justify-center gap-1 rounded-[1.75rem] p-2">
        {cameraViews.map((view) => (
          <button
            className={`rounded-2xl px-3.5 py-3 text-xs font-semibold transition ${
              view === activeCameraView
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                : "text-zinc-400 hover:bg-white/10 hover:text-white"
            }`}
            key={view}
            onClick={() => requestCameraView(view)}
            type="button"
          >
            {view}
          </button>
        ))}

        <div className="mx-1 h-5 w-px bg-zinc-600" />

        <button
          className="flex items-center gap-1 whitespace-nowrap rounded-2xl px-2.5 py-2 text-[10px] font-medium text-zinc-500 transition hover:bg-white/10 hover:text-zinc-300"
          onClick={requestFitToView}
          title="Fit to view"
          type="button"
        >
          <Maximize2 className="h-3 w-3" />
          Fit
        </button>
        <button
          className="flex items-center gap-1 whitespace-nowrap rounded-2xl px-2.5 py-2 text-[10px] font-medium text-zinc-500 transition hover:bg-white/10 hover:text-zinc-300"
          onClick={requestResetView}
          title="Reset current view preset"
          type="button"
        >
          <RefreshCw className="h-3 w-3" />
          Reset View
        </button>
        <button
          className="flex items-center gap-1 whitespace-nowrap rounded-2xl px-2.5 py-2 text-[10px] font-medium text-zinc-500 transition hover:bg-white/10 hover:text-zinc-300"
          onClick={requestResetCamera}
          title="Reset camera to default"
          type="button"
        >
          <RotateCcw className="h-3 w-3" />
          Reset Camera
        </button>
      </div>
    </nav>
  );
}
