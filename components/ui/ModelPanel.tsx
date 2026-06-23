"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Box,
  CheckSquare,
  Eye,
  EyeOff,
  Layers3,
  Square,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useModelImport } from "@/hooks/useModelImport";
import { useViewerStore } from "@/store/viewerStore";

export function ModelPanel() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmingBulkDelete, setConfirmingBulkDelete] = useState(false);

  const models = useViewerStore((state) => state.models);
  const selectedModelId = useViewerStore((state) => state.selectedModelId);
  const checkedModelIds = useViewerStore((state) => state.checkedModelIds);
  const selectModel = useViewerStore((state) => state.selectModel);
  const toggleModelVisibility = useViewerStore((state) => state.toggleModelVisibility);
  const removeModel = useViewerStore((state) => state.removeModel);
  const toggleModelChecked = useViewerStore((state) => state.toggleModelChecked);
  const clearChecked = useViewerStore((state) => state.clearChecked);
  const toggleAllChecked = useViewerStore((state) => state.toggleAllChecked);
  const toggleCheckedVisibility = useViewerStore((state) => state.toggleCheckedVisibility);
  const removeChecked = useViewerStore((state) => state.removeChecked);
  const { importFiles } = useModelImport();

  const loadedCount = models.filter((model) => model.status === "loaded").length;
  const visibleCount = models.filter(
    (model) => model.status === "loaded" && model.visible,
  ).length;
  const selectedModel = models.find((model) => model.id === selectedModelId);
  const checkedCount = checkedModelIds.size;
  const hasChecked = checkedCount > 0;
  const allChecked = models.length > 0 && models.every((m) => checkedModelIds.has(m.id));

  // Smooth scroll to selected model card when selection changes
  useEffect(() => {
    if (!selectedModelId) return;
    document
      .getElementById(`model-card-${selectedModelId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedModelId]);

  function handleBulkDeleteConfirm() {
    removeChecked();
    setConfirmingBulkDelete(false);
  }

  function handleBulkDeleteCancel() {
    setConfirmingBulkDelete(false);
  }

  return (
    <aside className="glass-panel pointer-events-auto absolute bottom-6 right-6 top-6 flex w-80 flex-col overflow-hidden rounded-[2rem]">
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
        {models.length > 0 ? (
          <button
            className={`rounded-xl p-1.5 transition ${
              allChecked
                ? "text-blue-300 hover:bg-blue-500/15"
                : "text-zinc-500 hover:bg-white/10 hover:text-zinc-300"
            }`}
            onClick={toggleAllChecked}
            title={allChecked ? "Deselect all" : "Select all"}
            type="button"
          >
            {allChecked ? (
              <CheckSquare className="h-4 w-4" />
            ) : (
              <Square className="h-4 w-4" />
            )}
          </button>
        ) : null}
      </div>

      {/* Bulk action bar — animates in/out when models are checked */}
      <AnimatePresence initial={false}>
        {hasChecked ? (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden border-b border-white/10"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <div className="px-3 py-2">
              <AnimatePresence initial={false} mode="wait">
                {confirmingBulkDelete ? (
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 px-3 py-2"
                    exit={{ opacity: 0, y: -4 }}
                    initial={{ opacity: 0, y: 4 }}
                    key="confirm"
                    transition={{ duration: 0.15 }}
                  >
                    <p className="flex-1 text-xs text-red-200">
                      Delete {checkedCount} model{checkedCount > 1 ? "s" : ""}?
                    </p>
                    <button
                      className="rounded-xl px-2.5 py-1.5 text-[10px] font-semibold text-zinc-400 transition hover:bg-white/10 hover:text-white"
                      onClick={handleBulkDeleteCancel}
                      type="button"
                    >
                      Cancel
                    </button>
                    <button
                      className="rounded-xl bg-red-500/20 px-2.5 py-1.5 text-[10px] font-semibold text-red-300 transition hover:bg-red-500/30 hover:text-red-200"
                      onClick={handleBulkDeleteConfirm}
                      type="button"
                    >
                      Delete
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2"
                    exit={{ opacity: 0, y: 4 }}
                    initial={{ opacity: 0, y: -4 }}
                    key="actions"
                    transition={{ duration: 0.15 }}
                  >
                    <p className="flex-1 text-xs font-medium text-zinc-300">
                      {checkedCount} selected
                    </p>
                    <button
                      className="rounded-xl p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                      onClick={() => toggleCheckedVisibility()}
                      title="Toggle visibility"
                      type="button"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                      className="rounded-xl p-1.5 text-zinc-400 transition hover:bg-red-500/15 hover:text-red-300"
                      onClick={() => setConfirmingBulkDelete(true)}
                      title="Delete selected"
                      type="button"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      className="rounded-xl p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                      onClick={() => {
                        clearChecked();
                        setConfirmingBulkDelete(false);
                      }}
                      title="Clear selection"
                      type="button"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {models.length > 0 ? (
          models.map((model) => {
            const isSelected = selectedModelId === model.id;
            const isChecked = checkedModelIds.has(model.id);
            const isError = model.status === "error";

            return (
              <div
                className={`group relative flex w-full items-center gap-2 overflow-hidden rounded-2xl p-3 text-left transition ${
                  isSelected
                    ? "bg-blue-500/15 text-white ring-1 ring-blue-400/30"
                    : "text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-300"
                } ${isError ? "ring-1 ring-red-400/20" : ""} ${
                  model.visible ? "" : "opacity-50"
                }`}
                id={`model-card-${model.id}`}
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
                {/* Checkbox for multi-select bulk actions */}
                <button
                  className={`relative z-10 shrink-0 rounded-lg p-0.5 transition ${
                    isChecked
                      ? "text-blue-300"
                      : "text-zinc-600 hover:text-zinc-400"
                  }`}
                  onClick={(event) => {
                    event.stopPropagation();
                    setConfirmingBulkDelete(false);
                    toggleModelChecked(model.id);
                  }}
                  title={isChecked ? "Deselect" : "Select for bulk action"}
                  type="button"
                >
                  {isChecked ? (
                    <CheckSquare className="h-4 w-4" />
                  ) : (
                    <Square className="h-4 w-4" />
                  )}
                </button>

                {isError ? (
                  <AlertTriangle className="relative z-10 h-4 w-4 shrink-0 text-red-300" />
                ) : (
                  <Box className="relative z-10 h-4 w-4 shrink-0" />
                )}

                <div className="relative z-10 min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{model.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    {model.format} · {model.sizeLabel}
                  </p>
                </div>

                <div className="relative z-10 flex items-center gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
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

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-500/10 p-2 text-blue-300">
              <Upload className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">Upload Models</p>
              <p className="mt-1 text-[11px] leading-5 text-zinc-500">
                Supports multiple GLB, GLTF, and STL files. GLB is recommended
                for complete scenes.
              </p>
            </div>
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
