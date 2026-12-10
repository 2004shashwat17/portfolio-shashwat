"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

type FigureProps = {
  progress: number;
  walking: boolean;
  reducedMotion: boolean;
  vertical: boolean;
};

function CharacterFigure({ progress, walking, reducedMotion, vertical }: FigureProps) {
  const figure = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useFrame(({ clock }, delta) => {
    if (!figure.current) return;
    const targetX = vertical ? 0 : (progress - 0.5) * Math.max(viewport.width - 1.8, 0);
    const targetY = vertical ? (0.5 - progress) * Math.max(viewport.height - 4.5, 0) : 0;
    figure.current.position.x = reducedMotion
      ? targetX
      : THREE.MathUtils.damp(figure.current.position.x, targetX, 4.5, delta);
    const facing = vertical ? 0 : targetX >= figure.current.position.x ? 0.35 : -0.35;
    figure.current.rotation.y = walking && !reducedMotion
      ? THREE.MathUtils.damp(figure.current.rotation.y, facing, 5, delta)
      : THREE.MathUtils.damp(figure.current.rotation.y, 0, 5, delta);
    const phase = walking && !reducedMotion ? clock.elapsedTime * 8 : 0;
    const stride = walking && !reducedMotion ? Math.sin(phase) * 0.48 : 0;
    if (leftLeg.current) leftLeg.current.rotation.x = stride;
    if (rightLeg.current) rightLeg.current.rotation.x = -stride;
    if (leftArm.current) leftArm.current.rotation.x = -stride * 0.65;
    if (rightArm.current) rightArm.current.rotation.x = stride * 0.65;
    const bounce = walking && !reducedMotion ? Math.abs(Math.sin(phase * 2)) * 0.035 : 0;
    const destinationY = targetY + bounce;
    figure.current.position.y = reducedMotion
      ? destinationY
      : THREE.MathUtils.damp(figure.current.position.y, destinationY, 4.5, delta);
  });

  return (
    <group ref={figure} position={[0, 0, 0]} scale={vertical ? 0.75 : 1}>
      <mesh position={[0, 1.7, 0]} castShadow>
        <capsuleGeometry args={[0.38, 0.68, 6, 12]} />
        <meshStandardMaterial color="#263b5c" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.16, 0.01]}>
        <boxGeometry args={[0.64, 0.1, 0.34]} />
        <meshStandardMaterial color="#dbe4ef" roughness={0.75} />
      </mesh>
      <mesh position={[0, 2.14, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.28, 12]} />
        <meshStandardMaterial color="#c58e71" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.53, 0]} castShadow>
        <sphereGeometry args={[0.35, 20, 16]} />
        <meshStandardMaterial color="#d6aa8e" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.77, -0.035]} castShadow>
        <sphereGeometry args={[0.355, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
        <meshStandardMaterial color="#302a2b" roughness={0.92} />
      </mesh>
      <mesh position={[-0.12, 2.57, 0.317]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#302a2b" roughness={1} />
      </mesh>
      <mesh position={[0.12, 2.57, 0.317]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#302a2b" roughness={1} />
      </mesh>
      <mesh position={[0, 2.48, 0.345]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="#bd8068" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.42, 0.33]}>
        <boxGeometry args={[0.085, 0.018, 0.018]} />
        <meshStandardMaterial color="#754a42" roughness={1} />
      </mesh>
      <group ref={leftArm} position={[-0.42, 1.99, 0]}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.48, 4, 10]} />
          <meshStandardMaterial color="#263b5c" roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.72, 0]}>
          <sphereGeometry args={[0.11, 10, 8]} />
          <meshStandardMaterial color="#d6aa8e" roughness={0.8} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.42, 1.99, 0]}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.48, 4, 10]} />
          <meshStandardMaterial color="#263b5c" roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.72, 0]}>
          <sphereGeometry args={[0.11, 10, 8]} />
          <meshStandardMaterial color="#d6aa8e" roughness={0.8} />
        </mesh>
      </group>
      <group ref={leftLeg} position={[-0.2, 1.18, 0]}>
        <mesh position={[0, -0.43, 0]} castShadow>
          <capsuleGeometry args={[0.15, 0.52, 4, 10]} />
          <meshStandardMaterial color="#263449" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.88, 0.015]}>
          <capsuleGeometry args={[0.12, 0.48, 4, 10]} />
          <meshStandardMaterial color="#263449" roughness={0.85} />
        </mesh>
        <mesh position={[0, -1.15, 0.12]}>
          <boxGeometry args={[0.22, 0.13, 0.42]} />
          <meshStandardMaterial color="#111827" roughness={0.85} />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.2, 1.18, 0]}>
        <mesh position={[0, -0.43, 0]} castShadow>
          <capsuleGeometry args={[0.15, 0.52, 4, 10]} />
          <meshStandardMaterial color="#263449" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.88, 0.015]}>
          <capsuleGeometry args={[0.12, 0.48, 4, 10]} />
          <meshStandardMaterial color="#263449" roughness={0.85} />
        </mesh>
        <mesh position={[0, -1.15, 0.12]}>
          <boxGeometry args={[0.22, 0.13, 0.42]} />
          <meshStandardMaterial color="#111827" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

export function CareerCharacterScene({ progress, walking, reducedMotion, vertical }: FigureProps) {
  return (
    <Canvas
      className="career-character-canvas"
      orthographic
      camera={{ position: [0, 1.38, 12], zoom: 62, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      aria-label="Animated 3D illustration of a professional walking along the career timeline"
      fallback={
        <div
          className={`career-static-character ${walking && !reducedMotion ? "walking" : ""} ${vertical ? "vertical" : ""}`}
          style={{
            left: vertical ? "50%" : `${7 + progress * 86}%`,
            top: vertical ? `${28 + progress * 44}%` : "54%",
          }}
          role="img"
          aria-label="Illustrated professional character on the career timeline"
        >
          <span className="static-character-head" />
          <span className="static-character-body" />
          <span className="static-character-arm left" />
          <span className="static-character-arm right" />
          <span className="static-character-leg left" />
          <span className="static-character-leg right" />
        </div>
      }
    >
      <ambientLight intensity={2.1} />
      <directionalLight position={[-3, 7, 5]} intensity={2.6} />
      <directionalLight position={[4, 3, -2]} intensity={1.2} color="#7c9dff" />
      <CharacterFigure progress={progress} walking={walking} reducedMotion={reducedMotion} vertical={vertical} />
    </Canvas>
  );
}
