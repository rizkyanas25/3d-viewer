export function SceneLights() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <hemisphereLight args={["#ffffff", "#1d293d", 1.1]} />
      <directionalLight
        castShadow
        intensity={2.2}
        position={[8, 10, 6]}
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight color="#60a5fa" intensity={1.1} position={[-7, 5, -6]} />
    </>
  );
}
