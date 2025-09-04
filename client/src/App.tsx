import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { OrbitControls, Stars as DreiStars } from "@react-three/drei";
import "@fontsource/inter";
import SolarSystem from "./components/SolarSystem";
import Controls from "./components/Controls";
import PlanetInfo from "./components/PlanetInfo";
import Stars from "./components/Stars";
import { useSolarSystem } from "./lib/stores/useSolarSystem";

function App() {
  const { initializeSystem } = useSolarSystem();

  useEffect(() => {
    initializeSystem();
  }, [initializeSystem]);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #0B1426 0%, #1E3A8A 100%)'
    }}>
      <Canvas
        shadows
        camera={{
          position: [0, 50, 100],
          fov: 60,
          near: 0.1,
          far: 10000
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        <color attach="background" args={["#0B1426"]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.1} />
        <pointLight 
          position={[0, 0, 0]} 
          intensity={2} 
          color="#F59E0B"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        <Suspense fallback={null}>
          <Stars />
          <SolarSystem />
        </Suspense>

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={10}
          maxDistance={500}
          autoRotate={false}
        />
      </Canvas>

      <Controls />
      <PlanetInfo />
    </div>
  );
}

export default App;
