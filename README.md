# 3D Editor

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-for-the-badge&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-0.182-black?style=for-the-badge&logo=three.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)

**A premium web-based 3D viewer for simultaneous loading, inspection, and management of multiple 3D assets**

[Live Demo](https://3d-viewer-nyunkk.vercel.app/) • [PRD](./docs/PRD.md) • [Phases](./docs/PHASES.md) • [AI Usage Report](./docs/AI_USAGE.md) • [Contact](#contact)

</div>

---

## ⚡ Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

---

## 🎨 Features

- **Simultaneous Multiple Loading** — Load multiple `.glb`, `.gltf`, or `.stl` files simultaneously and render them in a single shared scene.
- **Smooth Predefined Views** — Switch between Front, Back, Left, Right, Top, Bottom, and Isometric views with easing transitions.
- **Interactive Orientation Gizmo** — A clickable Drei 3D axes gizmo for quick viewport reorientation.
- **Model Layer Manager** — Sidebar to control visibility (eye icon), deletion (trash icon), and selection highlights (outline edges).
- **Dynamic Fit-to-View** — Automatically center and frame the camera based on the bounding boxes of all visible models.
- **High-Fidelity Interface** — Dark-first glassmorphism layout, drag-and-drop file loading, and status messages.

---

## 📸 Preview

### Interactive Workspace

The interface features a fullscreen 3D canvas on the left, an inspection header on the top-left, camera controls at the bottom, and a loaded model manager on the right.

### Operations

| Feature               | Description                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Drag & Drop**       | Drag supported files directly into the viewport to import them.                                              |
| **Highlight Outline** | Selecting a model triggers a blue wireframe highlight edge effect.                                           |
| **Memory Disposal**   | Disposing/deleting a model automatically revokes object URLs and clears GPU buffers to prevent memory leaks. |

---

## 🛠️ Tech Stack

| Category             | Technologies                                          |
| -------------------- | ----------------------------------------------------- |
| **Framework**        | Next.js 16 (App Router, Turbopack)                    |
| **3D Rendering**     | Three.js, React Three Fiber (R3F), Drei, three-stdlib |
| **State Management** | Zustand (Store-backed model and camera controls)      |
| **Language**         | TypeScript                                            |
| **Styling**          | Tailwind CSS 4                                        |
| **Icons**            | Lucide React                                          |

---

## 📁 Project Structure

```
3d-viewer/
├── app/                  # Next.js App Router
│   ├── globals.css       # Design tokens & glassmorphism styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # App entrypoint (renders AppShell)
├── components/
│   ├── canvas/           # 3D canvas components (ViewerCanvas, ModelRenderer, CameraController, Gizmo, Invalidator)
│   └── ui/               # UI components (AppShell, Header, ModelPanel, CameraToolbar, LoadingOverlay)
├── hooks/                # Custom hooks (useModelImport)
├── lib/                  # Utilities (modelLoaders, modelDisposal, modelBounds, cameraViews)
├── store/                # Zustand global store (viewerStore)
└── types/                # TypeScript type definitions
```

---

## 🎯 Design System

### Colors

- **Primary Accent**: `#2563EB` (Brand Blue)
- **Background**: `#09090B` (Dark Zinc)
- **Overlay**: Translucent panel fills (`rgba(12, 12, 16, 0.46)`) with white-bordered glass edges.

### Typography

- **Heading & UI**: Sans-Serif (Arial, Helvetica)
- **Details**: Source Code Pro style monospaced elements for metadata.

### Principles

- Rounded layout widgets (`rounded-[2rem]`).
- Clean floating widgets with glass backdrop blur (`backdrop-filter: blur(18px)`).
- Seamless user inputs with drag overlays and responsive hover states.

---

## 📜 Available Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start Next.js development server     |
| `npm run build`     | Compile production build             |
| `npm run lint`      | Run ESLint static analysis           |
| `npm run typecheck` | Run TypeScript compiler verification |

## 📖 Documentation

For detailed technical, architectural, and planning documentation, please refer to the following:

- **[📄 Product Requirements Document](./docs/PRD.md)** — Project targets, core features, and architectural scope.
- **[📄 Implementation Phases](./docs/PHASES.md)** — Detailed timeline, phase checklists, and validation steps.
- **[📄 AI Usage Report](./docs/AI_USAGE.md)** — AI tools, developer prompts, manual refactorings, and resolved technical challenges.

---

## 📧 Contact

**Rizky Anas Bukhori**

- 📧 Email: [rizkyanas25@gmail.com](mailto:rizkyanas25@gmail.com)
- 💼 LinkedIn: [Rizky Anas Bukhori](https://www.linkedin.com/in/rizky-anas-bukhori-9a692218b/)
- 📍 Location: Tulungagung, Indonesia

---

## 📝 License

© 2026 Rizky Anas Bukhori. All rights reserved.

---

<div align="center">

**Visual Interface Inspired by Prosthetic Editor Projects**

</div>
