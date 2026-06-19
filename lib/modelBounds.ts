import { Box3, Mesh, Object3D, Vector3 } from "three";
import type { ViewerModel } from "@/types/viewer";

export type ModelBounds = {
  box: Box3;
  center: Vector3;
  size: Vector3;
  radius: number;
};

export function getVisibleModelBounds(models: ViewerModel[]): ModelBounds | null {
  const box = new Box3();
  let hasBounds = false;

  models.forEach((model) => {
    if (model.status !== "loaded" || !model.visible) return;

    if (model.source === "stl") {
      model.geometry.computeBoundingBox();

      if (!model.geometry.boundingBox) return;

      const modelBox = model.geometry.boundingBox
        .clone()
        .translate(new Vector3(...model.position));

      box.union(modelBox);
      hasBounds = true;
      return;
    }

    const object = model.object.clone(true);
    object.position.add(new Vector3(...model.position));
    normalizeWorldMatrices(object);

    const modelBox = new Box3().setFromObject(object);

    if (!modelBox.isEmpty()) {
      box.union(modelBox);
      hasBounds = true;
    }
  });

  if (!hasBounds) return null;

  const center = box.getCenter(new Vector3());
  const size = box.getSize(new Vector3());
  const radius = Math.max(size.length() * 0.5, 1);

  return { box, center, size, radius };
}

function normalizeWorldMatrices(object: Object3D) {
  object.updateMatrixWorld(true);
  object.traverse((child) => {
    if (child instanceof Mesh) {
      child.updateMatrixWorld(true);
    }
  });
}
