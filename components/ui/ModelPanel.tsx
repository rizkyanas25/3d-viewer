"use client";

import { useRef } from "react";
import {
  AlertTriangle,
  Box,
  CheckSquare,
  Eye,
  EyeOff,
  Info,
  Layers3,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useModelImport } from "@/hooks/useModelImport";
import { useViewerStore } from "@/store/viewerStore";
import { emptyStateHighlights } from "./viewer-content";

export function ModelPanel() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const models = useViewerStore((state) => state.models);
  const selectedModelId = useViewerStore((state) => state.selectedModelId);
  const selectModel = useViewerStore((state) => state.selectModel);
  const toggleModelVisibility = useViewerStore(
    (state) => state.toggleModelVisibility,
  );
  const removeModel = useViewerStore((state) => state.removeModel);
  const importMessage = useViewerStore((state) => state.importMessage);
  const importSummary = useViewerStore((state) => state.importSummary);
  const clearImportMessage = useViewerStore((state) => state.clearImportMessage);
  const { importFiles } = useModelImport();
  const loadedCount = models.filter((model) => model.status === "loaded").length;
  const visibleCount = models.filter(
    (model) => model.status === "loaded" && model.visible,
  ).length;
  const selectedModel = models.find((model) => model.id === selectedModelId);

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
          {models.length}
        </span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {models.length > 0 ? (
          models.map((model) => {
            const isSelected = selectedModelId === model.id;
            const isError = model.status === "error";

            return (
              <div
                className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl p-3 text-left transition ${
                  isSelected
                    ? "bg-blue-500/15 text-white ring-1 ring-blue-400/30"
                    : "text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-300"
                } ${isError ? "ring-1 ring-red-400/20" : ""} ${
                  model.visible ? "" : "opacity-50"
                }`}
                key={model.id}
                onClick={() => selectModel(model.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectModel(model.id);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                {isError ? (
                  <AlertTriangle className="relative z-10 h-4 w-4 text-red-300" />
                ) : (
                  <Box className="relative z-10 h-4 w-4" />
                )}
                <div className="relative z-10 min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{model.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    {model.format} · {model.sizeLabel}
                  </p>
                </div>
                {isSelected ? (
                  <CheckSquare className="relative z-10 h-4 w-4 text-blue-300" />
                ) : (
                  <span className="relative z-10 h-4 w-4" />
                )}
                <div className="relative z-10 ml-1 flex items-center gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                  <button
                    className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleModelVisibility(model.id);
                    }}
                    title={model.visible ? "Hide model" : "Show model"}
                    type="button"
                  >
                    {model.visible ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    className="rounded-xl p-2 text-zinc-400 transition hover:bg-red-500/15 hover:text-red-300"
                    onClick={(event) => {
                      event.stopPropagation();
                      removeModel(model.id);
                    }}
                    title="Delete model"
                    type="button"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center text-zinc-500">
            <Upload className="mb-3 h-8 w-8 opacity-40" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              No models loaded
            </p>
            <p className="mt-2 text-xs leading-5">
              Choose multiple files or drag them into the viewport.
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 p-4">
        {models.length > 0 ? (
          <div className="mb-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Loaded
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-200">
                {loadedCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Visible
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-200">
                {visibleCount}
              </p>
            </div>
          </div>
        ) : null}

        {selectedModel ? (
          <div className="mb-3 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-3">
            <p className="truncate text-xs font-semibold text-blue-100">
              {selectedModel.name}
            </p>
            <p className="mt-1 text-[11px] leading-4 text-blue-100/60">
              {selectedModel.status === "error"
                ? selectedModel.error
                : `${selectedModel.format.toUpperCase()} · ${
                    selectedModel.visible ? "Visible" : "Hidden"
                  }`}
            </p>
          </div>
        ) : null}

        {importMessage ? (
          <div
            className={`mb-3 rounded-2xl border p-3 text-xs leading-5 ${
              importSummary?.failed
                ? "border-amber-400/20 bg-amber-500/10 text-amber-100"
                : "border-emerald-400/20 bg-emerald-500/10 text-emerald-100"
            }`}
          >
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="flex-1">{importMessage}</div>
              <button
                className="text-white/50 transition hover:text-white"
                onClick={clearImportMessage}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}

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

        <input
          accept=".glb,.gltf,.stl,model/gltf-binary,model/gltf+json"
          className="hidden"
          multiple
          onChange={(event) => {
            if (event.currentTarget.files) {
              void importFiles(event.currentTarget.files);
              event.currentTarget.value = "";
            }
          }}
          ref={fileInputRef}
          type="file"
        />
        <button
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
          onClick={() => fileInputRef.current?.click()}
          type="button"
        >
          <Upload className="h-4 w-4" />
          Choose model files
        </button>
      </div>
    </aside>
  );
}
