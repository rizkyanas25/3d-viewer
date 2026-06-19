import { create } from "zustand";
import type { ImportSummary, ViewerModel } from "@/types/viewer";

type ViewerStore = {
  models: ViewerModel[];
  selectedModelId: string | null;
  isImporting: boolean;
  importMessage: string | null;
  importSummary: ImportSummary | null;
  addModels: (models: ViewerModel[]) => void;
  selectModel: (id: string | null) => void;
  setImporting: (isImporting: boolean, message?: string | null) => void;
  setImportSummary: (summary: ImportSummary | null) => void;
  clearImportMessage: () => void;
};

export const useViewerStore = create<ViewerStore>((set) => ({
  models: [],
  selectedModelId: null,
  isImporting: false,
  importMessage: null,
  importSummary: null,
  addModels: (models) =>
    set((state) => ({
      models: [...state.models, ...models],
      selectedModelId:
        models.find((model) => model.status === "loaded")?.id ??
        state.selectedModelId,
    })),
  selectModel: (id) => set({ selectedModelId: id }),
  setImporting: (isImporting, message = null) =>
    set({ isImporting, importMessage: message }),
  setImportSummary: (summary) => set({ importSummary: summary }),
  clearImportMessage: () => set({ importMessage: null, importSummary: null }),
}));
