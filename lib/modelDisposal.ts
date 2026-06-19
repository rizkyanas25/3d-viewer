import { BufferGeometry, Material, Mesh, Object3D } from "three";
import type { ViewerModel } from "@/types/viewer";

export function disposeViewerModel(model: ViewerModel) {
  if (typeof URL !== "undefined") {
    URL.revokeObjectURL(model.url);
  }

  if (model.status !== "loaded") return;

  if (model.source === "stl") {
    model.geometry.dispose();
    return;
  }

  disposeObject(model.object);
}

function disposeObject(object: Object3D) {
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return;

    disposeGeometry(child.geometry);
    disposeMaterial(child.material);
  });
}

function disposeGeometry(geometry?: BufferGeometry) {
  geometry?.dispose();
}

function disposeMaterial(material: Material | Material[]) {
  if (Array.isArray(material)) {
    material.forEach((item) => item.dispose());
    return;
  }

  material.dispose();
}
