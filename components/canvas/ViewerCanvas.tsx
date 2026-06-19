"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useViewerStore } from "@/store/viewerStore";
import { ModelRenderer } from "./ModelRenderer";
import { SceneLights } from "./SceneLights";

export function ViewerCanvas() {
  const models = useViewerStore((state) => state.models);

  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: [6, 4.5, 6], fov: 40 }}
      shadows
      gl={{ antialias: true, preserveDrawingBuffer: true }}
    >
      <color attach="background" args={["#09090b"]} />
      <fog attach="fog" args={["#09090b", 16, 42]} />

      <PerspectiveCamera makeDefault position={[6, 4.5, 6]} fov={40} />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        maxDistance={80}
        minDistance={0.2}
      />

      <SceneLights />

      <gridHelper
        args={[28, 28, "#1d4ed8", "#27272a"]}
        position={[0, -0.02, 0]}
      />

      <group>
        {models.map((model) => (
          <ModelRenderer key={model.id} model={model} />
        ))}
      </group>
    </Canvas>
  );
}
