import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";
import { useSolarSystem } from "../lib/stores/useSolarSystem";

interface PlanetProps {
  planetData: {
    name: string;
    size: number;
    distance: number;
    color: string;
    orbitSpeed: number;
    rotationSpeed: number;
    description: string;
    facts: string[];
  };
  orbitSpeed: number;
}

export default function Planet({ planetData, orbitSpeed }: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { setSelectedPlanet, selectedPlanet, isPlaying } = useSolarSystem();
  const { camera } = useThree();

  const orbitAngleRef = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;

    // Orbit around the sun
    if (isPlaying) {
      orbitAngleRef.current += delta * orbitSpeed;
      const x = Math.cos(orbitAngleRef.current) * planetData.distance;
      const z = Math.sin(orbitAngleRef.current) * planetData.distance;
      groupRef.current.position.set(x, 0, z);

      // Rotate the planet on its axis
      meshRef.current.rotation.y += delta * planetData.rotationSpeed;
    }
  });

  const handleClick = () => {
    setSelectedPlanet(selectedPlanet === planetData.name ? null : planetData.name);
  };

  const isSelected = selectedPlanet === planetData.name;

  return (
    <group ref={groupRef}>
      <Sphere
        ref={meshRef}
        args={[planetData.size, 32, 32]}
        position={[planetData.distance, 0, 0]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshPhongMaterial 
          color={planetData.color}
          shininess={10}
          emissive={isSelected ? "#8B5CF6" : (hovered ? "#1E3A8A" : "#000000")}
          emissiveIntensity={isSelected ? 0.3 : (hovered ? 0.1 : 0)}
        />
      </Sphere>

      {/* Glow effect for selected planet */}
      {isSelected && (
        <Sphere
          args={[planetData.size * 1.2, 32, 32]}
          position={[planetData.distance, 0, 0]}
        >
          <meshBasicMaterial 
            color="#8B5CF6"
            transparent
            opacity={0.2}
            side={THREE.BackSide}
          />
        </Sphere>
      )}

      {/* Planet label */}
      <mesh position={[planetData.distance, planetData.size + 2, 0]}>
        <planeGeometry args={[8, 2]} />
        <meshBasicMaterial 
          color="#374151"
          transparent
          opacity={hovered || isSelected ? 0.8 : 0.6}
        />
      </mesh>
    </group>
  );
}
