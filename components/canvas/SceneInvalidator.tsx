"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import type { ViewerModel } from "@/types/viewer";

type SceneInvalidatorProps = {
  models: ViewerModel[];
};

export function SceneInvalidator({ models }: SceneInvalidatorProps) {
  const invalidate = useThree((state) => state.invalidate);
  const modelSignature = models
    .map((model) => `${model.id}:${model.status}:${model.visible}`)
    .join("|");

  useEffect(() => {
    invalidate();
  }, [invalidate, modelSignature]);

  return null;
}
