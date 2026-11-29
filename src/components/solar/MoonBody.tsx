import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import type { MoonData } from '../../data/solarSystem';
import { OrbitPath } from './OrbitPath';
import { BodyLabel } from './BodyLabel';
import { hoverCursor } from './hoverCursor';

const EMISSIVE_ON = new THREE.Color(0x333333);
const EMISSIVE_OFF = new THREE.Color(0x000000);

interface MoonBodyProps {
  data: MoonData;
  isSelected: boolean;
  onSelect: () => void;
}

export function MoonBody({ data, isSelected, onSelect }: MoonBodyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(data.texture);
  const angleRef = useRef((data.distance * 1.7) % (Math.PI * 2));

  useFrame(() => {
    if (!isSelected && groupRef.current) {
      angleRef.current += data.speed * 0.3;
      groupRef.current.position.x = Math.cos(angleRef.current) * data.distance;
      groupRef.current.position.z = Math.sin(angleRef.current) * data.distance;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  const handleSelect = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect();
  };

  // Hitbox invisible más grande para que las lunas pequeñas sean fáciles de clicar
  const hitboxRadius = Math.max(data.size * 2.5, 1.2);

  return (
    <group>
      <OrbitPath radius={data.distance} color="#8899aa" opacity={0.4} />
      <group ref={groupRef} position={[data.distance, 0, 0]}>
        <mesh ref={meshRef} onClick={handleSelect} {...hoverCursor}>
          <sphereGeometry args={[data.size, 32, 32]} />
          <meshStandardMaterial map={texture} emissive={isSelected ? EMISSIVE_ON : EMISSIVE_OFF} />
        </mesh>

        <mesh onClick={handleSelect} {...hoverCursor}>
          <sphereGeometry args={[hitboxRadius, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        <BodyLabel
          name={data.name}
          variant="moon"
          active={isSelected}
          height={data.size + 0.8}
          onSelect={onSelect}
        />
      </group>
    </group>
  );
}