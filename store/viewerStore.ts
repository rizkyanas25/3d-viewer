import { create } from "zustand";
import { disposeViewerModel } from "@/lib/modelDisposal";
import type { CameraCommand, CameraViewName } from "@/lib/cameraViews";
import type { ImportSummary, ViewerModel } from "@/types/viewer";

export type ToastVariant = "success" | "warning" | "info";

export type Toast = {
  id: number;
  message: string;
  variant: ToastVariant;
};

type ViewerStore = {
  models: ViewerModel[];
  selectedModelId: string | null;
  checkedModelIds: Set<string>;
  isImporting: boolean;
  importSummary: ImportSummary | null;
  toasts: Toast[];
  activeCameraView: CameraViewName;
  cameraCommand: CameraCommand | null;
  addModels: (models: ViewerModel[]) => void;
  selectModel: (id: string | null) => void;
  toggleModelVisibility: (id: string) => void;
  removeModel: (id: string) => void;
  toggleModelChecked: (id: string) => void;
  clearChecked: () => void;
  toggleAllChecked: () => void;
  toggleCheckedVisibility: () => void;
  removeChecked: () => void;
  requestCameraView: (view: CameraViewName) => void;
  requestFitToView: () => void;
  requestResetCamera: () => void;
  requestResetView: () => void;
  setImporting: (isImporting: boolean, message?: string | null) => void;
  setImportSummary: (summary: ImportSummary | null) => void;
  addToast: (message: string, variant?: ToastVariant) => void;
  removeToast: (id: number) => void;
};

let cameraCommandId = 0;
let toastId = 0;

function nextCameraCommandId() {
  cameraCommandId += 1;
  return cameraCommandId;
}

function nextToastId() {
  toastId += 1;
  return toastId;
}

export const useViewerStore = create<ViewerStore>((set) => ({
  models: [],
  selectedModelId: null,
  checkedModelIds: new Set<string>(),
  isImporting: false,
  importSummary: null,
  toasts: [],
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
      const checkedModelIds = new Set(state.checkedModelIds);
      checkedModelIds.delete(id);

      return { models: nextModels, selectedModelId, checkedModelIds };
    }),
  toggleModelChecked: (id) =>
    set((state) => {
      const checkedModelIds = new Set(state.checkedModelIds);
      if (checkedModelIds.has(id)) {
        checkedModelIds.delete(id);
      } else {
        checkedModelIds.add(id);
      }
      return { checkedModelIds };
    }),
  clearChecked: () => set({ checkedModelIds: new Set<string>() }),
  toggleAllChecked: () =>
    set((state) => {
      const allIds = state.models.map((m) => m.id);
      const allChecked = allIds.every((id) => state.checkedModelIds.has(id));
      // If all are already checked, deselect all; otherwise select all
      return {
        checkedModelIds: allChecked
          ? new Set<string>()
          : new Set<string>(allIds),
      };
    }),
  toggleCheckedVisibility: () =>
    set((state) => {
      const checked = state.checkedModelIds;
      const checkedModels = state.models.filter((m) => checked.has(m.id));
      // Majority-rule: if most are visible, hide all; otherwise show all
      const visibleCount = checkedModels.filter((m) => m.visible).length;
      const makeVisible = visibleCount <= checkedModels.length / 2;
      return {
        models: state.models.map((model) =>
          checked.has(model.id) ? { ...model, visible: makeVisible } : model,
        ),
      };
    }),
  removeChecked: () =>
    set((state) => {
      const checked = state.checkedModelIds;
      state.models
        .filter((m) => checked.has(m.id))
        .forEach((m) => disposeViewerModel(m));
      const nextModels = state.models.filter((m) => !checked.has(m.id));
      const selectedModelId =
        state.selectedModelId && checked.has(state.selectedModelId)
          ? nextModels.find((m) => m.status === "loaded")?.id ?? null
          : state.selectedModelId;
      return {
        models: nextModels,
        selectedModelId,
        checkedModelIds: new Set<string>(),
      };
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
  setImporting: (isImporting, _message = null) =>
    set({ isImporting }),
  setImportSummary: (summary) => set({ importSummary: summary }),
  addToast: (message, variant = "info") =>
    set((state) => ({
      toasts: [...state.toasts, { id: nextToastId(), message, variant }],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
