import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import Orbit from "./Orbit";
import { planetData } from "../lib/planetData";
import { useSolarSystem } from "../lib/stores/useSolarSystem";

export default function SolarSystem() {
  const groupRef = useRef<THREE.Group>(null);
  const { animationSpeed, isPlaying } = useSolarSystem();

  useFrame((state, delta) => {
    if (!isPlaying || !groupRef.current) return;
    
    // Rotate the entire system slightly for visual effect
    groupRef.current.rotation.y += delta * 0.01 * animationSpeed;
  });

  return (
    <group ref={groupRef}>
      <Sun />
      
      {planetData.map((planet, index) => (
        <group key={planet.name}>
          <Orbit radius={planet.distance} />
          <Planet 
            planetData={planet}
            orbitSpeed={planet.orbitSpeed * animationSpeed}
          />
        </group>
      ))}
    </group>
  );
}
