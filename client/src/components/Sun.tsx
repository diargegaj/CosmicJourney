import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";
import { useSolarSystem } from "../lib/stores/useSolarSystem";

export default function Sun() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { isPlaying } = useSolarSystem();

  useFrame((state, delta) => {
    if (!meshRef.current || !isPlaying) return;
    
    // Slow rotation for the sun
    meshRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group>
      <Sphere ref={meshRef} args={[8, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#F59E0B"
        />
      </Sphere>
      
      {/* Sun glow effect */}
      <Sphere args={[12, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#F59E0B"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}
