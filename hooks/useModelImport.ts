"use client";

import { useCallback } from "react";
import { getModelFormat, loadModelFile } from "@/lib/modelLoaders";
import { useViewerStore } from "@/store/viewerStore";

export function useModelImport() {
  const addModels = useViewerStore((state) => state.addModels);
  const setImporting = useViewerStore((state) => state.setImporting);
  const setImportSummary = useViewerStore((state) => state.setImportSummary);
  const requestFitToView = useViewerStore((state) => state.requestFitToView);

  const importFiles = useCallback(
    async (fileList: FileList | File[]) => {
      const files = Array.from(fileList);

      if (files.length === 0) return;

      const supportedFiles = files.filter((file) => getModelFormat(file));
      const rejectedCount = files.length - supportedFiles.length;

      if (supportedFiles.length === 0) {
        setImportSummary({ loaded: 0, failed: files.length });
        setImporting(false, "No supported files found. Use GLB, GLTF, or STL.");
        return;
      }

      setImporting(true, `Importing ${supportedFiles.length} model file(s)...`);

      const loadedModels = await Promise.all(
        supportedFiles.map((file) =>
          loadModelFile(file),
        ),
      );
      const loadedCount = loadedModels.filter(
        (model) => model.status === "loaded",
      ).length;
      const failedCount = loadedModels.length - loadedCount + rejectedCount;

      addModels(loadedModels);
      setImportSummary({ loaded: loadedCount, failed: failedCount });
      setImporting(
        false,
        failedCount > 0
          ? `${loadedCount} model(s) loaded, ${failedCount} failed.`
          : `${loadedCount} model(s) loaded successfully.`,
      );

      if (loadedCount > 0) {
        // Auto fit-to-view after import so the full assembly is immediately
        // framed in the viewport without requiring a manual camera adjustment.
        requestFitToView();
      }
    },
    [addModels, requestFitToView, setImportSummary, setImporting],
  );

  return { importFiles };
}
