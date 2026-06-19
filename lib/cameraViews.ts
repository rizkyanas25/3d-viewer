import type { Vector3Tuple } from "three";

export type CameraViewName =
  | "Front"
  | "Back"
  | "Left"
  | "Right"
  | "Top"
  | "Bottom"
  | "Isometric";

export type CameraCommand =
  | {
      id: number;
      type: "view";
      view: CameraViewName;
    }
  | {
      id: number;
      type: "fit";
    }
  | {
      id: number;
      type: "reset";
    }
  | {
      id: number;
      type: "reset-view";
    };

export type CameraViewPreset = {
  name: CameraViewName;
  direction: Vector3Tuple;
  up: Vector3Tuple;
};

export const cameraViewPresets: CameraViewPreset[] = [
  { name: "Front", direction: [0, 0, 1], up: [0, 1, 0] },
  { name: "Back", direction: [0, 0, -1], up: [0, 1, 0] },
  { name: "Left", direction: [-1, 0, 0], up: [0, 1, 0] },
  { name: "Right", direction: [1, 0, 0], up: [0, 1, 0] },
  { name: "Top", direction: [0, 1, 0], up: [0, 0, -1] },
  { name: "Bottom", direction: [0, -1, 0], up: [0, 0, 1] },
  { name: "Isometric", direction: [1, 0.8, 1], up: [0, 1, 0] },
];

export const defaultCameraView = cameraViewPresets.find(
  (preset) => preset.name === "Isometric",
)!;
