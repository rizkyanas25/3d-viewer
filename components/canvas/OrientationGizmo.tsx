"use client";

import { GizmoHelper, GizmoViewport } from "@react-three/drei";

export function OrientationGizmo() {
  return (
    <GizmoHelper alignment="bottom-right" margin={[420, 148]}>
      <GizmoViewport
        axisColors={["#ef4444", "#22c55e", "#3b82f6"]}
        labelColor="#f8fafc"
        axisHeadScale={0.85}
        hideNegativeAxes={false}
      />
    </GizmoHelper>
  );
}
