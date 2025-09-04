import { useMemo } from "react";
import * as THREE from "three";

interface OrbitProps {
  radius: number;
}

export default function Orbit({ radius }: OrbitProps) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(
      0, 0,
      radius, radius,
      0, 2 * Math.PI,
      false,
      0
    );
    
    const points = curve.getPoints(100);
    return points.map(point => new THREE.Vector3(point.x, 0, point.y));
  }, [radius]);

  const geometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return geometry;
  }, [points]);

  return (
    <primitive object={new THREE.Line(geometry, new THREE.LineBasicMaterial({
      color: "#374151",
      transparent: true,
      opacity: 0.3
    }))} />
  );
}
