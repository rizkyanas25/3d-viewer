"use client";

import { Clone, Edges } from "@react-three/drei";
import type { ViewerModel } from "@/types/viewer";
import { useViewerStore } from "@/store/viewerStore";

type ModelRendererProps = {
  model: ViewerModel;
};

export function ModelRenderer({ model }: ModelRendererProps) {
  const selectedModelId = useViewerStore((state) => state.selectedModelId);
  const selectModel = useViewerStore((state) => state.selectModel);
  const isSelected = selectedModelId === model.id;

  if (model.status !== "loaded") return null;

  if (model.source === "gltf") {
    return (
      <group
        name={model.name}
        onClick={(event) => {
          event.stopPropagation();
          selectModel(model.id);
        }}
        position={model.position}
      >
        <Clone object={model.object} />
      </group>
    );
  }

  return (
    <group
      name={model.name}
      onClick={(event) => {
        event.stopPropagation();
        selectModel(model.id);
      }}
      position={model.position}
    >
        <mesh castShadow receiveShadow geometry={model.geometry}>
          <meshStandardMaterial
            color={isSelected ? "#60a5fa" : model.color}
            metalness={0.08}
            roughness={0.48}
          />
          {isSelected ? <Edges color="#bfdbfe" threshold={20} /> : null}
        </mesh>
    </group>
  );
}
