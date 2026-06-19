"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MathUtils, Vector3 } from "three";
import {
  cameraViewPresets,
  defaultCameraView,
  type CameraCommand,
  type CameraViewPreset,
} from "@/lib/cameraViews";
import { getVisibleModelBounds } from "@/lib/modelBounds";
import { useViewerStore } from "@/store/viewerStore";

type CameraControllerProps = {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
};

type CameraAnimation = {
  fromPosition: Vector3;
  toPosition: Vector3;
  fromTarget: Vector3;
  toTarget: Vector3;
  fromUp: Vector3;
  toUp: Vector3;
  elapsed: number;
  duration: number;
};

const DEFAULT_TARGET = new Vector3(0, 0, 0);
const DEFAULT_RADIUS = 8;

export function CameraController({ controlsRef }: CameraControllerProps) {
  const { camera, invalidate } = useThree();
  const models = useViewerStore((state) => state.models);
  const cameraCommand = useViewerStore((state) => state.cameraCommand);
  const activeCameraView = useViewerStore((state) => state.activeCameraView);
  const animationRef = useRef<CameraAnimation | null>(null);
  const lastCommandId = useRef<number | null>(null);
  const bounds = useMemo(() => getVisibleModelBounds(models), [models]);

  const getCameraDistance = useCallback(
    (radius: number) => {
      const fov = MathUtils.degToRad("fov" in camera ? camera.fov : 40);
      return Math.max(radius / Math.sin(fov / 2), 3);
    },
    [camera],
  );

  const animateTo = useCallback(
    (
      target: Vector3,
      direction: Vector3,
      up: Vector3,
      radius: number,
      preset?: CameraViewPreset,
    ) => {
    const distance = getCameraDistance(radius);
    const toPosition = target.clone().add(direction.multiplyScalar(distance));
    const controls = controlsRef.current;

    animationRef.current = {
      fromPosition: camera.position.clone(),
      toPosition,
      fromTarget: controls?.target.clone() ?? DEFAULT_TARGET.clone(),
      toTarget: target.clone(),
      fromUp: camera.up.clone(),
      toUp: preset ? new Vector3(...preset.up).normalize() : up,
      elapsed: 0,
      duration: 650,
    };

    invalidate();
    },
    [camera, controlsRef, getCameraDistance, invalidate],
  );

  const startCameraCommand = useCallback(
    (command: CameraCommand) => {
      const currentTarget = controlsRef.current?.target.clone() ?? DEFAULT_TARGET;
      const targetBounds = bounds;

      if (command.type === "fit") {
        const target = targetBounds?.center ?? DEFAULT_TARGET;
        const radius = targetBounds?.radius ?? DEFAULT_RADIUS;
        const direction = camera.position.clone().sub(currentTarget).normalize();
        const safeDirection =
          direction.lengthSq() > 0
            ? direction
            : new Vector3(...defaultCameraView.direction).normalize();

        animateTo(target, safeDirection, camera.up.clone(), radius);
        return;
      }

      const isResetView = command.type === "reset-view";
      const preset =
        command.type === "reset"
          ? defaultCameraView
          : isResetView
            ? (cameraViewPresets.find((view) => view.name === activeCameraView) ?? defaultCameraView)
            : (cameraViewPresets.find((view) => view.name === command.view) ?? defaultCameraView);

      const target =
        command.type === "reset"
          ? DEFAULT_TARGET
          : targetBounds?.center ?? DEFAULT_TARGET;

      const radius =
        command.type === "reset"
          ? DEFAULT_RADIUS
          : targetBounds?.radius ?? DEFAULT_RADIUS;
 
       animateTo(
         target,
         new Vector3(...preset.direction).normalize(),
         new Vector3(...preset.up).normalize(),
         radius,
         preset,
       );
     },
     [animateTo, bounds, camera, controlsRef, activeCameraView],
  );

  useEffect(() => {
    if (!cameraCommand || lastCommandId.current === cameraCommand.id) return;

    lastCommandId.current = cameraCommand.id;
    startCameraCommand(cameraCommand);
  }, [cameraCommand, startCameraCommand]);

  useFrame((_, delta) => {
    const animation = animationRef.current;

    if (!animation) return;

    animation.elapsed += delta * 1000;
    const progress = Math.min(animation.elapsed / animation.duration, 1);
    const eased = easeInOutCubic(progress);

    camera.position.lerpVectors(
      animation.fromPosition,
      animation.toPosition,
      eased,
    );
    camera.up.lerpVectors(animation.fromUp, animation.toUp, eased).normalize();

    const target = new Vector3().lerpVectors(
      animation.fromTarget,
      animation.toTarget,
      eased,
    );
    const controls = controlsRef.current;

    if (controls) {
      controls.target.copy(target);
      controls.update();
    } else {
      camera.lookAt(target);
    }

    invalidate();

    if (progress >= 1) {
      camera.position.copy(animation.toPosition);
      camera.up.copy(animation.toUp).normalize();
      controls?.target.copy(animation.toTarget);
      controls?.update();
      animationRef.current = null;
      invalidate();
    }
  });

  return null;
}

function easeInOutCubic(value: number) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}
