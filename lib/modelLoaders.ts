import { GLTFLoader, STLLoader } from "three-stdlib";
import {
  BufferGeometry,
  Mesh,
  MeshStandardMaterial,
  Object3D,
} from "three";
import type { ModelFormat, ViewerModel } from "@/types/viewer";

const supportedFormats = new Set<ModelFormat>(["glb", "gltf", "stl"]);

export function getModelFormat(file: File): ModelFormat | null {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension || !supportedFormats.has(extension as ModelFormat)) {
    return null;
  }

  return extension as ModelFormat;
}

export async function loadModelFile(
  file: File,
): Promise<ViewerModel> {
  const format = getModelFormat(file);
  const url = URL.createObjectURL(file);
  const id = createModelId(file.name);
  // Group position fixed at world origin, no offset or centering applied.
  // Each file's vertex coordinates already calibrated in shared world space
  // by the source software, so loading all parts at [0,0,0] lets them
  // reconstruct the full assembly correctly.
  const position: [number, number, number] = [0, 0, 0];
  const sizeLabel = formatBytes(file.size);

  if (!format) {
    return {
      id,
      name: file.name,
      format: "glb",
      status: "error",
      url,
      position,
      visible: false,
      error: "Unsupported file type. Please use GLB, GLTF, or STL.",
      sizeLabel,
    };
  }

  try {
    if (format === "stl") {
      const loader = new STLLoader();
      const geometry = await loader.loadAsync(url);
      prepareGeometry(geometry);

      return {
        id,
        name: file.name,
        format,
        status: "loaded",
        url,
        position,
        visible: true,
        source: "stl",
        geometry,
        color: "#a7b8d8",
        sizeLabel,
      };
    }

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(url);
    const object = gltf.scene;

    prepareObject(object);

    return {
      id,
      name: file.name,
      format,
      status: "loaded",
      url,
      position,
      visible: true,
      source: "gltf",
      object,
      sizeLabel,
    };
  } catch (error) {
    URL.revokeObjectURL(url);

    return {
      id,
      name: file.name,
      format,
      status: "error",
      url,
      position,
      visible: false,
      error:
        error instanceof Error
          ? error.message
          : "The model could not be parsed.",
      sizeLabel,
    };
  }
}

function createModelId(fileName: string) {
  const slug = fileName
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const suffix =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : `${Date.now()}`;

  return `${slug || "model"}-${suffix}`;
}

function prepareGeometry(geometry: BufferGeometry) {
  // Removed geometry.center(). Centering each STL part individually
  // would destroy relative positions between parts in a multi-file assembly.
  // Vertex normals and bounding data still computed for lighting and camera framing.
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
}

function prepareObject(object: Object3D) {
  object.traverse((child) => {
    if (child instanceof Mesh) {
      child.castShadow = false;
      child.receiveShadow = false;

      if (!child.material) {
        child.material = new MeshStandardMaterial({
          color: "#a7b8d8",
          roughness: 0.55,
          metalness: 0.08,
        });
      }
    }
  });
  // Removed bounding box centering (object.position.sub(center)).
  // Each loaded model must keep its original world-space position
  // so the full assembly reconstructs correctly when all files loaded together.
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
