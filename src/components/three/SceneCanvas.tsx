"use client";
import { OrbitControls } from "@react-three/drei/core";
import { Canvas, useThree } from "@react-three/fiber";
import type { CanvasProps } from "@react-three/fiber";

function CanvasOrbitControls() {
  // The Inspector shares the wrapper and needs its own pointer events.
  const canvas = useThree((state) => state.renderer.domElement);
  return <OrbitControls domElement={canvas} />;
}

export default function SceneCanvas({ children, ...props }: CanvasProps) {
  return (
    <Canvas {...props}>
      {children}
      <CanvasOrbitControls />
    </Canvas>
  );
}
