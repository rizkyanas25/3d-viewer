import { create } from "zustand";
import { disposeViewerModel } from "@/lib/modelDisposal";
import type { CameraCommand, CameraViewName } from "@/lib/cameraViews";
import type { ImportSummary, ViewerModel } from "@/types/viewer";

type ViewerStore = {
  models: ViewerModel[];
  selectedModelId: string | null;
  isImporting: boolean;
  importMessage: string | null;
  importSummary: ImportSummary | null;
  activeCameraView: CameraViewName;
  cameraCommand: CameraCommand | null;
  addModels: (models: ViewerModel[]) => void;
  selectModel: (id: string | null) => void;
  toggleModelVisibility: (id: string) => void;
  removeModel: (id: string) => void;
  requestCameraView: (view: CameraViewName) => void;
  requestFitToView: () => void;
  requestResetCamera: () => void;
  requestResetView: () => void;
  setImporting: (isImporting: boolean, message?: string | null) => void;
  setImportSummary: (summary: ImportSummary | null) => void;
  clearImportMessage: () => void;
};

let cameraCommandId = 0;

function nextCameraCommandId() {
  cameraCommandId += 1;
  return cameraCommandId;
}

export const useViewerStore = create<ViewerStore>((set) => ({
  models: [],
  selectedModelId: null,
  isImporting: false,
  importMessage: null,
  importSummary: null,
  activeCameraView: "Isometric",
  cameraCommand: null,
  addModels: (models) =>
    set((state) => ({
      models: [...state.models, ...models],
      selectedModelId:
        models.find((model) => model.status === "loaded")?.id ??
        state.selectedModelId,
    })),
  selectModel: (id) => set({ selectedModelId: id }),
  toggleModelVisibility: (id) =>
    set((state) => ({
      models: state.models.map((model) =>
        model.id === id ? { ...model, visible: !model.visible } : model,
      ),
    })),
  removeModel: (id) =>
    set((state) => {
      const modelToRemove = state.models.find((model) => model.id === id);

      if (modelToRemove) {
        disposeViewerModel(modelToRemove);
      }

      const nextModels = state.models.filter((model) => model.id !== id);
      const selectedModelId =
        state.selectedModelId === id
          ? nextModels.find((model) => model.status === "loaded")?.id ?? null
          : state.selectedModelId;

      return { models: nextModels, selectedModelId };
    }),
  requestCameraView: (view) =>
    set({
      activeCameraView: view,
      cameraCommand: { id: nextCameraCommandId(), type: "view", view },
    }),
  requestFitToView: () =>
    set({ cameraCommand: { id: nextCameraCommandId(), type: "fit" } }),
  requestResetCamera: () =>
    set({
      activeCameraView: "Isometric",
      cameraCommand: { id: nextCameraCommandId(), type: "reset" },
    }),
  requestResetView: () =>
    set({
      cameraCommand: { id: nextCameraCommandId(), type: "reset-view" },
    }),
  setImporting: (isImporting, message = null) =>
    set({ isImporting, importMessage: message }),
  setImportSummary: (summary) => set({ importSummary: summary }),
  clearImportMessage: () => set({ importMessage: null, importSummary: null }),
}));
