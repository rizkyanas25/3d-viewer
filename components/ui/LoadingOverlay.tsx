"use client";

import { Loader2 } from "lucide-react";
import { useViewerStore } from "@/store/viewerStore";

export function LoadingOverlay() {
  const isImporting = useViewerStore((state) => state.isImporting);
  const importMessage = useViewerStore((state) => state.importMessage);

  if (!isImporting) return null;

  return (
    <div className="pointer-events-auto absolute inset-0 z-40 flex items-center justify-center bg-black/55 backdrop-blur-md">
      <div className="glass-panel flex min-w-72 flex-col items-center rounded-[2rem] p-7 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-blue-300" />
        <h2 className="mt-4 text-lg font-semibold">Processing Models</h2>
        <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-400">
          {importMessage ?? "Parsing uploaded model files..."}
        </p>
      </div>
    </div>
  );
}
