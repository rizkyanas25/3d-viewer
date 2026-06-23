"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useViewerStore } from "@/store/viewerStore";
import { CameraController } from "./CameraController";
import { ModelRenderer } from "./ModelRenderer";
import { OrientationGizmo } from "./OrientationGizmo";
import { SceneInvalidator } from "./SceneInvalidator";
import { SceneLights } from "./SceneLights";

export function ViewerCanvas() {
  const models = useViewerStore((state) => state.models);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: [6, 4.5, 6], fov: 40 }}
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ antialias: true, powerPreference: "high-performance" }}
      performance={{ min: 0.5 }}
    >
      <color attach="background" args={["#09090b"]} />
      {/*
        Fog range pushed out to [120, 300] to accommodate large assemblies
        in mm-scale coordinates (dental models around 70mm wide).
        Original range [16, 42] was clipping parts of the model.
      */}
      <fog attach="fog" args={["#09090b", 120, 300]} />

      <PerspectiveCamera makeDefault position={[6, 4.5, 6]} fov={40} />
      {/* maxDistance increased from 80 to 500 so user can zoom out far enough
          to frame a full mm-scale assembly without hitting the orbit limit. */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.12}
        maxDistance={500}
        minDistance={0.2}
      />
      <CameraController controlsRef={controlsRef} />
      <SceneInvalidator models={models} />

      <SceneLights />

      <gridHelper args={[28, 20, "#1d4ed8", "#27272a"]} position={[0, -0.02, 0]} />

      <group>
        {models.map((model) => (
          <ModelRenderer key={model.id} model={model} />
        ))}
      </group>

      <OrientationGizmo />
    </Canvas>
  );
}
