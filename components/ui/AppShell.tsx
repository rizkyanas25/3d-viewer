import { CameraToolbar } from "./CameraToolbar";
import { Header } from "./Header";
import { ModelPanel } from "./ModelPanel";
import { ScenePlaceholder } from "./ScenePlaceholder";
import { StatusStrip } from "./StatusStrip";

export function AppShell() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-zinc-950 text-white">
      <div className="scene-backdrop absolute inset-0" />
      <ScenePlaceholder />

      <div className="pointer-events-none absolute inset-0 z-10 p-6">
        <Header />
        <ModelPanel />
        <StatusStrip />
        <CameraToolbar />
      </div>
    </main>
  );
}
