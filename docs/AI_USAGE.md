# AI Usage Report

This document outlines the AI-assisted development process, tools, prompts, manual adjustments, and challenges encountered during the creation of the `3d-viewer` project.

---

## 📦 Project Origin & Code Reuse (Why Development was Accelerated)

To maximize efficiency and meet the 8-hour development target, this project was developed by referencing and reusing core structures from our pre-existing local React Three Fiber project, `prosthetic-editor`. This approach justified our development speed and high visual polish by avoiding boilerplate coding.

### What Was Reused & Refactored:
- **State Store Architecture:** The Zustand store layout from `prosthetic-editor` was repurposed and converted to TypeScript to track active selections, model lists, and loading states.
- **Model Loader Pipelines:** The asynchronous import structures for loading `.glb` and `.stl` files via browser object URLs were refactored for Next.js App Router.
- **Glassmorphism Design Tokens:** Tailwind classes and glass panels (Header, Sidebar, overlay elements) were ported and customized for a generic inspection layout.
- **Stripped Code:** Unrelated features such as CSG boolean subtractions, primitive shape creation, interactive transform controls, and distance measurements were systematically removed.

---

## 🛠️ Tools Used

- **ChatGPT / Gemini** — Primary AI coding assistants for project planning, architecture scaffolding, code generation, and debugging.
- **Antigravity** — IDE workspace environment.

---

## 💬 Example of Used Prompts

> *The following are selected examples of prompts used during development. Many other prompts were used throughout the session that were not individually documented.*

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

### 6. Dental Assembly Position Fix
> "The app should load all 59 dental STL files simultaneously and reconstruct the full assembly using original file positions. Can you check `lib/modelLoaders.ts`, `hooks/useModelImport.ts`, and `components/canvas/ModelRenderer.tsx`, then explain why the assembly is not showing correctly and what needs to be fixed?"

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
  - Merged `CameraToolbar` into a single unified bar with a visual separator between view preset buttons and action buttons (Fit, Reset View, Reset Camera), with distinct font sizing to create visual hierarchy.
  - Relocated `OrientationGizmo` from hardcoded `bottom-right` to `bottom-left` to prevent overlap at any screen size.
  - Removed dead-code components (`StatusStrip.tsx`) and resolved unused exports.
- **Camera Animation Logic:** Manually tuned the `easeInOutCubic` interpolation in `CameraController.tsx` to synchronously lerp camera position, camera up vector, and `OrbitControls` target within a single `useFrame` loop. This ensures the camera and orbit pivot stay in sync throughout the transition instead of snapping.
- **Reset View Command:** Added a `reset-view` command type to the `CameraCommand` union and a `requestResetView` action to the Zustand store. This allows re-fitting the camera to the currently active view preset without resetting to the Isometric default, which is a different behavior from `requestResetCamera`.
- **Demand Rendering Strategy:** Chose `frameloop="demand"` for GPU efficiency and manually solved the blank-canvas problem by implementing `SceneInvalidator.tsx` and calling R3F's `invalidate()` inside `ModelRenderer.tsx` on mount and visibility change.
- **Dental Assembly Scene Tuning:** After inspecting the actual asset bounds, manually adjusted fog range from `[16, 42]` to `[120, 300]` and `OrbitControls` `maxDistance` from `80` to `500` to accommodate models with millimeter-unit coordinates without clipping or orbit lock.
- **Bulk Selection & Actions:** Added multi-select checkbox per model card with an animated bulk action bar (Framer Motion height + opacity transition) supporting toggle visibility and bulk delete. Bulk delete uses an inline confirm state that crossfades within the bar instead of a separate modal, keeping the interaction contained to the panel.
- **Duplicate Detection:** Added filename-based duplicate detection on import. Duplicate files are skipped with a descriptive toast. If a single duplicate is detected, the existing model card is auto-highlighted via `selectModel` and smooth-scrolled into view.
- **Toast Notification System:** Replaced the inline import message block in the panel with a viewport-level toast system positioned top-center. Toasts auto-dismiss after 4 seconds and animate in/out using Framer Motion. Three variants: success, warning, info.
- **Select All / Deselect All:** Added a toggle-all checkbox button in the panel header. Uses majority-rule logic: if all models are already checked, clicking deselects all; otherwise selects all.
- **Scroll to Selected:** Added a `useEffect` in `ModelPanel` that calls `scrollIntoView({ behavior: "smooth", block: "nearest" })` whenever `selectedModelId` changes, ensuring the active card is always visible without forcing a jump when already in view.

---

## 🚀 Challenges Encountered & Resolutions

### 1. Canvas Invalidation with `frameloop="demand"`
* **Challenge:** Newly imported models were invisible upon loading. Because the canvas uses `frameloop="demand"` to save device's GPU cycles, frames are only drawn on demand. Asynchronous loading finished after the initial mounting frames, leaving the canvas blank.
* **Resolution:** Created `SceneInvalidator.tsx` to watch model list changes and added a `useEffect` inside `ModelRenderer.tsx` that calls R3F's `invalidate()` on mount and state change, forcing a canvas redraw.

### 2. Render Loop Hijacking by `GizmoHelper`
* **Challenge:** Adding Drei's `GizmoHelper` with `renderPriority={2}` resulted in a completely black canvas. The grid helper and models disappeared entirely, leaving only the orientation axes visible on top of the CSS background.
* **Resolution:** Discovered that setting a custom `renderPriority` > 0 on the gizmo disables R3F's automatic rendering loop because R3F expects a manual render pass. Removing `renderPriority` (allowing it to default to `0`/standard rendering) resolved the conflict, successfully drawing both the 3D scene and the gizmo overlay.

### 3. STL Scaling & Auto-Fit
* **Challenge:** STL files from CAD environments are frequently scaled in millimeters and positioned far off-center, causing them to clip or appear out of focus.
* **Resolution:** Implemented `geometry.center()` on geometry preparation, and designed a robust `getVisibleModelBounds()` utility to compute dynamic bounding boxes. This dynamically calculates target camera distances for the `fit-to-view` transition.

### 4. Dental Assembly Reconstruction

* **Challenge:** After the initial submission, the assessment team clarified that all 59 provided dental STL files represent a single full assembly (upper jaw, lower jaw, individual teeth and gum segments) and should reconstruct the complete dental structure in one scene. The original implementation was centering each model individually and applying index-based placement offsets, which completely broke relative positions between parts.
* **How AI helped:** Asked AI to inspect the actual asset files to diagnose the root cause. AI ran a bounds analysis on several sample STL files, confirmed the coordinates were already calibrated in a shared world space, and identified three specific code locations causing the issue: `geometry.center()` in the STL loader, `object.position.sub(center)` in the GLTF loader, and the `getModelPosition(index)` offset function. AI also identified secondary issues: fog and `maxDistance` values that would clip or limit navigation on models with millimeter-unit coordinates.
* **Resolution:** Removed all centering and placement offset logic. Each file's original vertex coordinates are preserved so parts automatically align. Expanded scene bounds (fog and orbit limits) to accommodate models with millimeter-unit coordinates. Added auto fit-to-view after import.
