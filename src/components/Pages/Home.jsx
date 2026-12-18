import { Center, Text } from "@react-three/drei";
import { Canvas, useLoader, useFrame, useThree } from "@react-three/fiber";
import { useRef, Suspense, useEffect } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { Leva, useControls } from "leva";

function Scene() {
  document.documentElement.classList.toggle("dark", false);

  const pointer = useThree((s) => s.pointer);
  const gl = useThree((s) => s.gl);

  const viewport = useThree((s) => s.viewport);
  const responsive = Math.min(1, viewport.width / 6); // ajusta 8 a tu gusto

  useEffect(() => {
    const onMove = (e) => {
      const rect = gl.domElement.getBoundingClientRect();
      pointer.set(
        THREE.MathUtils.clamp(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -1,
          1,
        ),
        THREE.MathUtils.clamp(
          -((e.clientY - rect.top) / rect.height) * 2 + 1,
          -1,
          1,
        ),
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl, pointer]);

  const groupRef = useRef();

  const model = useLoader(GLTFLoader, "./Big_Head_Model.glb", (loader) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("./draco/");
    loader.setDRACOLoader(dracoLoader);
  });

  const { intensity, smoothness } = useControls("Cursor Follow", {
    intensity: { value: 0.5, min: 0.1, max: 2, step: 0.1 },
    smoothness: { value: 0.2, min: 0.01, max: 0.5, step: 0.01 },
  });

  const { radius } = useControls("Outline", {
    radius: { value: 3.25, min: 0.1, max: 5, step: 0.01 },
  });

  const { outline_x, outline_y, outline_z } = useControls("Position Outline", {
    outline_x: { value: 0.03, min: -10, max: 10, step: 0.01 },
    outline_y: { value: -1.6, min: -10, max: 10, step: 0.01 },
    outline_z: { value: -3.8, min: -10, max: 10, step: 0.01 },
  });

  const { position_X, position_Y, position_Z, scale } = useControls("Model", {
    position_X: { value: 0.03, min: -10, max: 10, step: 0.01 },
    position_Y: { value: -0.5, min: -10, max: 10, step: 0.01 },
    position_Z: { value: -1, min: -10, max: 10, step: 0.01 },
    scale: { value: 0.8, min: 0.01, max: 10, step: 0.01 },
  });

  useFrame((state) => {
    if (!groupRef.current) return;

    const targetRotY = state.pointer.x * intensity;
    const targetRotX = state.pointer.y * intensity; // Negativo para seguir el cursor arriba/abajo

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      smoothness,
    );

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      smoothness,
    );
  });

  return (
    <>
      {/* <Leva hidden /> */}
      <ambientLight intensity={20} />

      <group
        position={[position_X, position_Y, position_Z]}
        scale={scale * responsive}
        rotation-y={3.1416}
      >
        <group ref={groupRef}>
          <Center>
            <primitive object={model.scene} />
          </Center>
        </group>
      </group>

      <mesh position={[outline_x, outline_y, outline_z]}>
        <sphereGeometry args={[radius * responsive, 32, 32]} />
        <meshBasicMaterial color="black" />
      </mesh>
    </>
  );
}
export default function Home() {
  return (
    <section className="relative h-full min-h-0 w-full overflow-hidden">
      <Leva hidden />

      <Canvas dpr={[1, 1.5]} className="absolute inset-0">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <h1
        className="
    pointer-events-none absolute inset-x-0
    top-[20%] md:top-[3%]
    px-4 text-center font-black leading-none text-4xl md:text-6xl lg:text-7xl
  "
      >
        <span className="block whitespace-nowrap text-black">WELCOME TO</span>
        <span className="block whitespace-nowrap text-accent">
          MY PORTFOLIO!
        </span>
      </h1>
    </section>
  );
}
