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
    <>
      <nav className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center justify-center">
        <div className="glass-panel flex justify-center gap-1 rounded-[1.75rem] p-2">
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
      </div>
      </nav>

      <nav className="glass-panel pointer-events-auto absolute bottom-6 right-[23rem] flex gap-1 rounded-[1.75rem] p-2">
        <button
          className="glass-icon-button"
          onClick={requestFitToView}
          title="Fit to view"
          type="button"
        >
          <Maximize2 className="h-5 w-5" />
        </button>
        <button
          className="glass-icon-button"
          onClick={requestResetView}
          title="Reset current view preset"
          type="button"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
        <button
          className="glass-icon-button"
          onClick={requestResetCamera}
          title="Reset camera to default"
          type="button"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </nav>
    </>
  );
}
