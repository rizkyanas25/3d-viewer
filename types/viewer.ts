import type { BufferGeometry, Object3D, Vector3Tuple } from "three";

export type ModelFormat = "glb" | "gltf" | "stl";

export type ModelStatus = "loaded" | "error";

export type ViewerModel =
  | {
      id: string;
      name: string;
      format: ModelFormat;
      status: "loaded";
      url: string;
      position: Vector3Tuple;
      visible: boolean;
      source: "gltf";
      object: Object3D;
      sizeLabel: string;
    }
  | {
      id: string;
      name: string;
      format: ModelFormat;
      status: "loaded";
      url: string;
      position: Vector3Tuple;
      visible: boolean;
      source: "stl";
      geometry: BufferGeometry;
      color: string;
      sizeLabel: string;
    }
  | {
      id: string;
      name: string;
      format: ModelFormat;
      status: "error";
      url: string;
      position: Vector3Tuple;
      visible: boolean;
      error: string;
      sizeLabel: string;
    };

export type ImportSummary = {
  loaded: number;
  failed: number;
};
