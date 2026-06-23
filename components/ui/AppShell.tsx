"use client";

import { useState } from "react";
import { ViewerCanvas } from "@/components/canvas/ViewerCanvas";
import { useModelImport } from "@/hooks/useModelImport";
import { useViewerStore } from "@/store/viewerStore";
import { CameraToolbar } from "./CameraToolbar";
import { Header } from "./Header";
import { LoadingOverlay } from "./LoadingOverlay";
import { ModelPanel } from "./ModelPanel";
import { ScenePlaceholder } from "./ScenePlaceholder";
import { ToastContainer } from "./ToastContainer";

export function AppShell() {
  const [isDragging, setIsDragging] = useState(false);
  const models = useViewerStore((state) => state.models);
  const { importFiles } = useModelImport();

  return (
    <main
      className="relative h-screen w-screen overflow-hidden bg-zinc-950 text-white"
      onDragLeave={(event) => {
        if (event.currentTarget === event.target) {
          setIsDragging(false);
        }
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        void importFiles(event.dataTransfer.files);
      }}
    >
      <div className="scene-backdrop absolute inset-0" />
      <ViewerCanvas />
      {models.length === 0 ? <ScenePlaceholder /> : null}

      <div className="pointer-events-none absolute inset-0 z-10 p-6">
        <Header />
        <ModelPanel />
        <CameraToolbar />
      </div>

      {isDragging ? (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-blue-950/30 backdrop-blur-sm">
          <div className="rounded-[2rem] border border-blue-300/30 bg-blue-500/15 px-8 py-5 text-sm font-semibold text-blue-50 shadow-2xl shadow-blue-950/40">
            Drop GLB, GLTF, or STL files to import
          </div>
        </div>
      ) : null}

      <LoadingOverlay />
      <ToastContainer />
    </main>
  );
}
