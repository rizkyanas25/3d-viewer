# 3D Viewer Implementation Phases

> [!NOTE]
> **Development Strategy & Code Reuse Note:**
> To complete the development efficiently within the assessment time limit, this project leverages pre-existing code structures, Zustand store boilerplate, and 3D canvas modules from our local `prosthetic-editor` project. By refactoring, converting Vite JS modules into Next.js App Router + TypeScript, and removing editor-specific components (CSG, measurements, transform tools), we accelerated scaffolding (Phases 1-2) and loading setups (Phases 3-4), focusing our development cycles on implementing camera preset animations and custom orientation gizmos.

## Phase 0 — Product Planning

### Goal

Define the product requirements, implementation plan, and design direction before writing the app.

### Tasks

- Create `docs/PRD.md`.
- Create `docs/PHASES.md`.
- Define Prosthetic Editor-inspired design language.

### Deliverables

- PRD document.
- Phase plan document.

## Phase 1 — Next.js Foundation

### Goal

Create the `3d-viewer` app foundation using Next.js, TypeScript, Tailwind, and the 3D dependencies.

### Tasks

- Scaffold Next.js App Router project.
- Add TypeScript and Tailwind setup.
- Install `three`, `@react-three/fiber`, `@react-three/drei`, `zustand`, `lucide-react`, and `framer-motion`.
- Create base app layout and global styles.
- Add initial README skeleton.

### Deliverables

- Running Next.js app.
- Fullscreen base layout.
- Dependency setup.

### Validation

- Run lint/build if available.
- Start local dev server for quick smoke test if practical.

## Phase 2 — Viewer Shell and Design System

### Goal

Implement the Prosthetic Editor-like UI shell before wiring advanced viewer behavior.

### Tasks

- Add fullscreen app shell.
- Add floating header.
- Add glassmorphism right-side model panel.
- Add bottom camera/action toolbar.
- Add loading/empty states.
- Add reusable button/panel styling patterns.

### Deliverables

- App visually resembles the Prosthetic Editor language.
- UI regions are ready for model and camera controls.

### Validation

- Verify layout at common viewport sizes.
- Confirm pointer events do not block canvas interactions.

## Phase 3 — Model Loading

### Goal

Support loading multiple GLB/GLTF/STL models into a shared scene.

### Tasks

- Implement upload button with `multiple` file support.
- Implement drag-and-drop support.
- Add GLTF/GLB loader path.
- Add STL loader path.
- Store model metadata in Zustand.
- Render all loaded models in one scene.
- Add loading and parse error feedback.
- Revoke object URLs on deletion.

### Deliverables

- Multiple uploaded models render together.
- Model list updates after upload.
- Unsupported files are rejected gracefully.

### Validation

- Test with at least one `.glb` and one `.stl`.
- Test multiple files in one upload.
- Test drag-and-drop.

## Phase 4 — Model Management

### Goal

Add practical scene model controls for usability and bonus points.

### Tasks

- Add selected model state.
- Add model visibility toggle.
- Add delete model action.
- Add model count and format labels.
- Add optional color/material fallback for STL models.

### Deliverables

- Reviewers can manage the scene from the model panel.
- Hidden models are ignored by fit-to-view.

### Validation

- Toggle visibility on multiple models.
- Delete models and verify object URLs are cleaned up.

## Phase 5 — Camera Controls

### Goal

Implement smooth predefined camera views, fit-to-view, reset, and OrbitControls integration.

### Tasks

- Define camera view presets:
  - Front
  - Back
  - Left
  - Right
  - Top
  - Bottom
  - Isometric
- Implement smooth camera animation.
- Synchronize OrbitControls target.
- Implement fit-to-view using visible model bounds.
- Implement reset camera to default isometric view.

### Deliverables

- All required camera buttons work.
- Camera movement is smooth and predictable.
- Fit-to-view frames all visible models.

### Validation

- Test every camera preset.
- Test fit/reset with zero, one, and multiple models.
- Test orbit/pan/zoom after camera animation.

## Phase 6 — Orientation Gizmo

### Goal

Add a visible and usable orientation gizmo/view cube.

### Tasks

- Add Drei `GizmoHelper` and `GizmoViewport`, or an equivalent open-source solution.
- Position gizmo where it does not conflict with main UI.
- Wire gizmo interactions to camera orientation.
- Style gizmo to match the glass/blue visual language where possible.

### Deliverables

- Users can reorient the camera through the gizmo.
- Gizmo remains readable in the viewer.

### Validation

- Test gizmo clicks for major axes.
- Confirm camera and OrbitControls stay synchronized.

## Phase 7 — Documentation and AI Usage

### Goal

Prepare submission-ready documentation.

### Tasks

- Write README with:
  - project overview
  - tech stack
  - setup instructions
  - local development commands
  - feature list
  - supported file formats
- Write AI_USAGE.md with:
  - AI tools used
  - prompts used
  - AI-assisted implementation areas
  - manual adjustments
  - challenges and resolutions

### Deliverables

- Complete `README.md`.
- Complete `AI_USAGE.md`.

### Validation

- Follow setup instructions from a clean perspective.
- Ensure AI usage report is transparent and specific.

## Phase 8 — Final Polish and Submission Check

### Goal

Perform final quality pass before submission.

### Tasks

- Remove unused code and dependencies.
- Check responsiveness.
- Improve empty/loading/error microcopy.
- Run lint/build.
- Capture optional screenshots or short demo video.
- Verify all requirements against PRD acceptance criteria.

### Deliverables

- Submission-ready source code.
- Optional screenshots/demo.

### Validation

- `npm run lint`
- `npm run build`
- Manual test with provided 3D assets.

## Implementation Notes

- Avoid carrying over unnecessary Prosthetic Editor features.
- Borrow the visual style, not the whole product scope.
- Prefer solving required assessment features before bonus features.
- Use bonus features only when they do not risk core stability.
