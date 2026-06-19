# AI Usage Report

This document outlines the AI-assisted development process, tools, prompts, manual adjustments, and challenges encountered during the creation of the `3d-viewer` project.

---

## 📦 Project Origin & Code Reuse (Why Pengerjaan was Accelerated)

To maximize efficiency and meet the 8-hour development target, this project was developed by referencing and reusing core structures from our pre-existing local React Three Fiber project, `prosthetic-editor`. This approach justified our rapid pengerjaan speed and high visual polish by avoiding boilerplate coding.

### What Was Reused & Refactored:
- **State Store Architecture:** The Zustand store layout from `prosthetic-editor` was repurposed and converted to TypeScript to track active selections, model lists, and loading states.
- **Model Loader Pipelines:** The asynchronous import structures for loading `.glb` and `.stl` files via browser object URLs were refactored for Next.js App Router.
- **Glassmorphism Design Tokens:** Tailwind classes and glass panels (Header, Sidebar, overlay elements) were ported and customized for a generic inspection layout.
- **Stripped Code:** Unrelated features such as CSG boolean subtractions, primitive shape creation, interactive transform controls, and distance measurements were systematically removed.

---

## 🛠️ Tools Used

- **ChatGPT / Codex / Claude** — Primary AI coding assistants for project planning, architecture scaffolding, code generation, and debugging.
- **Visual Studio Code / Cursor** — IDE workspace environment.

---

## 💬 Prompts Used

### 1. Product Planning
> "Review the frontend technical test requirements for a React/Next.js + Three.js 3D viewer. Help me draft a PRD (Product Requirements Document) and a phased implementation plan (Phases 0 to 8) to implement multi-model loading, predefined camera views, an orientation gizmo, and a polished dark-first glassmorphism UI."

### 2. Architecture & Zustand Setup
> "How do I design a Zustand state store in Next.js + TypeScript to manage loaded 3D models (GLB, GLTF, STL), tracking their loading status, file format, size, visibility, position, and active selection? Provide the store structure and model data types."

### 3. Asynchronous Model Loaders
> "Create helper functions using Three.js `GLTFLoader` and `STLLoader` in Next.js to parse uploaded files from local object URLs. Center the geometries, handle errors gracefully, and calculate scale/triangles."

### 4. Smooth Camera Views & Transitions
> "How do I implement predefined orthographic-style camera views (Front, Back, Left, Right, Top, Bottom, Isometric) with smooth easing transitions in React Three Fiber? The camera position, camera up vector, and OrbitControls target should transition synchronously using `useFrame`."

### 5. Orientation Gizmo Integration
> "How do I display an interactive orientation gizmo / view cube at the bottom-right corner using Drei's `GizmoHelper` and `GizmoViewport` inside a React Three Fiber Canvas?"

---

## ⚙️ AI-Assisted Components & Modules

- **State Management:** `store/viewerStore.ts` (Zustand state and actions).
- **Model Parsing & Cleanup:** `lib/modelLoaders.ts` (GLTF/STL parsing) and `lib/modelDisposal.ts` (GPU buffer garbage collection).
- **Camera Controller:** `components/canvas/CameraController.tsx` (Eased vector lerping) and `lib/modelBounds.ts` (Bounding box calculations).
- **Interface Shell:** Slicing of glassmorphism components (`AppShell.tsx`, `ModelPanel.tsx`, `CameraToolbar.tsx`).

---

## 🛠️ Manual Adjustments & Refactorings

- **Visual Style & Reference:** Reused visual concepts (glassmorphism panels, translucent fills, layout borders) from an existing local project (`prosthetic-editor`). Ported Vite+JS concepts to Next.js App Router + TypeScript while discarding unrelated editor features (CSG, measurements, transform gizmos, primitive creation).
- **Layout Polishing:**
  - Enlarged `ModelPanel` to span full-height (`bottom-6` to `top-6`) for a premium panel layout.
  - Split `CameraToolbar` to center the preset buttons while shifting utility actions (fit & reset) next to the right model panel.
  - Removed dead-code components (`StatusStrip.tsx`) and resolved unused exports.

---

## 🚀 Challenges Encountered & Resolutions

### 1. Canvas Invalidation with `frameloop="demand"`
* **Challenge:** Newly imported models were invisible upon loading. Because the canvas uses `frameloop="demand"` to save MacBook Air GPU cycles, frames are only drawn on demand. Asynchronous loading finished after the initial mounting frames, leaving the canvas blank.
* **Resolution:** Created `SceneInvalidator.tsx` to watch model list changes and added a `useEffect` inside `ModelRenderer.tsx` that calls R3F's `invalidate()` on mount and state change, forcing a canvas redraw.

### 2. Render Loop Hijacking by `GizmoHelper`
* **Challenge:** Adding Drei's `GizmoHelper` with `renderPriority={2}` resulted in a completely black canvas. The grid helper and models disappeared entirely, leaving only the orientation axes visible on top of the CSS background.
* **Resolution:** Discovered that setting a custom `renderPriority` > 0 on the gizmo disables R3F's automatic rendering loop because R3F expects a manual render pass. Removing `renderPriority` (allowing it to default to `0`/standard rendering) resolved the conflict, successfully drawing both the 3D scene and the gizmo overlay.

### 3. STL Scaling & Auto-Fit
* **Challenge:** STL files from CAD environments are frequently scaled in millimeters and positioned far off-center, causing them to clip or appear out of focus.
* **Resolution:** Implemented `geometry.center()` on geometry preparation, and designed a robust `getVisibleModelBounds()` utility to compute dynamic bounding boxes. This dynamically calculates target camera distances for the `fit-to-view` transition.
