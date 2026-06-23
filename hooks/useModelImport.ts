"use client";

import { useCallback } from "react";
import { getModelFormat, loadModelFile } from "@/lib/modelLoaders";
import { useViewerStore } from "@/store/viewerStore";

export function useModelImport() {
  const models = useViewerStore((state) => state.models);
  const addModels = useViewerStore((state) => state.addModels);
  const selectModel = useViewerStore((state) => state.selectModel);
  const setImporting = useViewerStore((state) => state.setImporting);
  const setImportSummary = useViewerStore((state) => state.setImportSummary);
  const requestFitToView = useViewerStore((state) => state.requestFitToView);
  const addToast = useViewerStore((state) => state.addToast);

  const importFiles = useCallback(
    async (fileList: FileList | File[]) => {
      const files = Array.from(fileList);

      if (files.length === 0) return;

      const supportedFiles = files.filter((file) => getModelFormat(file));
      const rejectedCount = files.length - supportedFiles.length;

      if (supportedFiles.length === 0) {
        setImportSummary({ loaded: 0, failed: files.length });
        addToast("No supported files found. Use GLB, GLTF, or STL.", "warning");
        return;
      }

      // Duplicate detection — skip files whose name already exists in the scene.
      const existingNames = new Set(models.map((m) => m.name));
      const uniqueFiles = supportedFiles.filter((f) => !existingNames.has(f.name));
      const duplicateCount = supportedFiles.length - uniqueFiles.length;

      if (uniqueFiles.length === 0) {
        setImportSummary({ loaded: 0, failed: 0 });
        const dupeMsg =
          duplicateCount === 1
            ? `"${supportedFiles[0].name}" is already loaded.`
            : `All ${duplicateCount} files already loaded. No duplicates added.`;
        addToast(dupeMsg, "warning");
        // Highlight the existing model when exactly one duplicate is detected
        if (duplicateCount === 1) {
          const existing = models.find((m) => m.name === supportedFiles[0].name);
          if (existing) selectModel(existing.id);
        }
        return;
      }

      setImporting(true);

      const loadedModels = await Promise.all(
        uniqueFiles.map((file) => loadModelFile(file)),
      );
      const loadedCount = loadedModels.filter(
        (model) => model.status === "loaded",
      ).length;
      const failedCount = loadedModels.length - loadedCount + rejectedCount;
      const skippedMsg = duplicateCount > 0 ? ` ${duplicateCount} duplicate(s) skipped.` : "";

      addModels(loadedModels);
      setImportSummary({ loaded: loadedCount, failed: failedCount });
      setImporting(false);

      if (failedCount > 0) {
        addToast(
          `${loadedCount} model(s) loaded, ${failedCount} failed.${skippedMsg}`,
          "warning",
        );
      } else {
        addToast(
          `${loadedCount} model(s) loaded successfully.${skippedMsg}`,
          "success",
        );
      }

      if (loadedCount > 0) {
        // Auto fit-to-view after import so the full assembly is immediately
        // framed in the viewport without requiring a manual camera adjustment.
        requestFitToView();
      }
    },
    [addModels, addToast, models, requestFitToView, selectModel, setImportSummary, setImporting],
  );

  return { importFiles };
}
