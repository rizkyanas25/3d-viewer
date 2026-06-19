# 3D Viewer PRD

## Overview

`3d-viewer` is a web-based 3D model viewer built with Next.js, React, TypeScript, Three.js, React Three Fiber, and Drei. The app allows users to load multiple 3D assets, view them in a shared scene, control camera orientation, and manage loaded models through a polished UI inspired by the existing Prosthetic Editor design language.

## Development Methodology & Code Reuse

To accelerate pengerjaan (development speed) and ensure high visual fidelity, this project directly reuses structural boilerplate, 3D canvas components, and state management patterns from our existing local application, `prosthetic-editor`. Rather than building the viewer from the ground up, we ported and refined key mechanisms:
- **3D Canvas & Loader Boilerplate:** Reused and converted Vite-based React hooks and helper functions for GLTF/STL file loading and GPU memory cleanup.
- **Glassmorphism UI Shell:** Ported visual component structures (floating sidebar, centered control navs, loading overlays) to a Next.js App Router + TypeScript codebase.
- **Zustand Store Patterns:** Adapted the global store architecture for tracking active selections and model listings.
- **Scope Exclusion:** Editor-specific features (CSG boolean operations, transform gizmos, primitive creation, measurement systems) from the reference project were completely excluded to deliver a lightweight, specialized 3D viewer.

## Goals

- Build a focused assessment-ready 3D viewer that satisfies the technical test requirements.
- Support multiple simultaneous model uploads for `.glb`, `.gltf`, and `.stl` files.
- Provide smooth camera movement between predefined orthographic-style viewpoints.
- Include an orientation gizmo/view cube for quick camera reorientation.
- Keep the UI clean, maintainable, and visually consistent with Prosthetic Editor.
- Document setup, AI usage, and implementation decisions clearly.

## Non-Goals

- Do not build prosthetic editing features such as CSG subtraction, measurement tools, or primitive modeling.
- Do not implement backend storage, authentication, or cloud uploads.
- Do not optimize for very large production CAD files beyond reasonable browser-side handling.
- Do not introduce unnecessary editor complexity that distracts from the assessment requirements.

## Target Users

- Assessment reviewers who need to verify model loading, camera controls, and code quality.
- Developers evaluating the project locally with provided test assets.

## Core User Stories

- As a reviewer, I can upload multiple GLB/GLTF/STL files and see all models in one scene.
- As a reviewer, I can drag and drop supported model files into the viewport.
- As a reviewer, I can see a list of loaded models with useful metadata.
- As a reviewer, I can hide, show, or delete individual models.
- As a reviewer, I can switch camera views using Front, Back, Left, Right, Top, Bottom, and Isometric buttons.
- As a reviewer, I can use a gizmo/view cube to reorient the camera quickly.
- As a reviewer, I can orbit, pan, zoom, fit all models to view, and reset the camera.
- As a developer, I can run the app locally using README instructions.

## Functional Requirements

### Model Loading

- Provide a file upload control that accepts `.glb`, `.gltf`, and `.stl`.
- Support selecting multiple files in one upload.
- Support drag-and-drop loading into the viewport as a bonus feature.
- Render every uploaded model in the same Three.js scene.
- Preserve complete GLTF/GLB scenes where possible instead of extracting only the first mesh.
- Render STL files as meshes with a consistent viewer material.
- Track each model with:
  - ID
  - original file name
  - format
  - visibility state
  - loaded status
  - object URL or parsed scene reference
- Revoke object URLs when models are removed or replaced.
- Show a friendly empty state before files are loaded.
- Show loading and error states for model parsing failures.

### Camera Controls

- Include predefined view buttons:
  - Front
  - Back
  - Left
  - Right
  - Top
  - Bottom
  - Isometric
- Animate camera transitions smoothly.
- Keep OrbitControls target synchronized with scene/model bounds.
- Include fit-to-view functionality.
- Include reset camera functionality.
- Preserve rotate, pan, and zoom behavior through OrbitControls.

### Gizmo / Orientation Control

- Display an orientation gizmo or view cube inside the viewport.
- Allow users to click gizmo axes/faces to reorient the camera.
- Prefer a maintained Drei/open-source solution when possible.
- Keep gizmo styling consistent with the app UI.

### Scene Interaction

- Orbit, pan, and zoom must remain available at all times unless temporarily interrupted by camera animation.
- Fit-to-view should account for all currently visible models.
- Reset camera should return to the default isometric view and target.
- The scene should include grid, lighting, and shadows suitable for inspecting models.

### UI

- Provide a simple interface with:
  - upload button
  - drag-and-drop hint
  - loaded model list
  - model visibility toggle
  - model delete action
  - camera view buttons
  - fit-to-view button
  - reset view button
- Keep the interface compact and assessment-friendly.
- Avoid overbuilding editor functionality.

## Design Language

The UI should feel like a refined sibling of Prosthetic Editor:

- Fullscreen viewport-first layout.
- Glassmorphism panels with translucent backgrounds, blur, soft borders, and subtle shadows.
- Rounded 2xl/3xl controls and panels.
- Floating header in the upper-left area.
- Right-side model/layers panel.
- Bottom-center or lower floating camera/action toolbar.
- Light/dark theme support if time allows; otherwise use a polished dark-first theme.
- Blue accent color for primary actions and active states.
- Minimal icon usage through `lucide-react`.
- Subtle motion for panel entry and button interactions via Framer Motion.
- Clear empty/loading/error states with calm, technical wording.

## Technical Architecture

### Framework

- Next.js with App Router.
- React + TypeScript.
- Client-side 3D viewer components using `"use client"`.

### 3D Stack

- `three`
- `@react-three/fiber`
- `@react-three/drei`
- `three-stdlib` loaders if needed.

### State Management

- Zustand for viewer state:
  - loaded models
  - selected model ID
  - camera command/request state
  - loading/error events
  - theme if implemented

### Suggested Structure

```txt
3d-viewer/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    canvas/
      ViewerCanvas.tsx
      ModelRenderer.tsx
      CameraController.tsx
      OrientationGizmo.tsx
      SceneLights.tsx
      DropZoneHandler.tsx
    ui/
      AppShell.tsx
      Header.tsx
      ModelPanel.tsx
      CameraToolbar.tsx
      UploadButton.tsx
      LoadingOverlay.tsx
  lib/
    modelLoaders.ts
    cameraViews.ts
    bounds.ts
    fileUtils.ts
  store/
    viewerStore.ts
  docs/
    PRD.md
    PHASES.md
  README.md
  AI_USAGE.md
```

## Acceptance Criteria

- The project runs locally with documented commands.
- Multiple GLB/GLTF/STL files can be loaded together.
- All loaded models appear in the same scene.
- File upload and drag-and-drop both work.
- The loaded model list updates after upload and supports delete/visibility.
- Front, Back, Left, Right, Top, Bottom, and Isometric buttons move the camera smoothly.
- Orbit, pan, and zoom work.
- Fit-to-view frames all visible models.
- Reset view returns to a clean default camera state.
- An orientation gizmo/view cube is visible and usable.
- README and AI_USAGE are present and truthful.
- Code is TypeScript-based and organized into reusable components.

## Risks and Mitigations

- GLTF files with external assets may fail when uploaded without related buffers/textures.
  - Mitigation: Prefer GLB for robust local upload; document GLTF limitations if needed.
- Model scales may vary greatly.
  - Mitigation: Fit-to-view uses bounding boxes across visible models.
- Camera top/bottom views can make OrbitControls feel inverted.
  - Mitigation: set camera up vectors carefully per view and test each preset.
- Gizmo compatibility can cost time.
  - Mitigation: use Drei `GizmoHelper`/`GizmoViewport` first before custom view cube.
- Next.js SSR can conflict with browser-only Three.js APIs.
  - Mitigation: isolate viewer in client components and avoid server-side loader usage.

## Success Definition

The final submission should feel like a deliberately scoped 3D viewer, not a leftover editor. It should borrow Prosthetic Editor's visual polish while focusing tightly on model loading, camera interaction, and assessment clarity.
