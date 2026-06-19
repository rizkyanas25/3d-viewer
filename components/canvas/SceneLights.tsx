export function SceneLights() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <hemisphereLight args={["#ffffff", "#1d293d", 1.1]} />
      <directionalLight
        intensity={1.8}
        position={[8, 10, 6]}
      />
      <pointLight color="#60a5fa" intensity={1.1} position={[-7, 5, -6]} />
    </>
  );
}
