import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, createPortal, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { createPortal as createDomPortal } from "react-dom";
import { useReducedMotion } from "./hooks";
import { GraphicsBoundary, webGLAvailable } from "./GraphicsBoundary";
function Robot({ onComplete }: { onComplete: () => void }) {
  const { scene, animations } = useLoader(GLTFLoader, "/assets/models/guardian.glb");
  const root = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const elapsed = useRef(0);
  const complete = useRef(false);
  const gait = useRef<THREE.AnimationAction | null>(null);
  const rig = useMemo(() => {
    const model = clone(scene);
    model.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        const original = o.material as THREE.MeshStandardMaterial;
        const material = original.clone();
        material.color.set(
          original.name === "Main"
            ? "#373d43"
            : original.name === "Black"
              ? "#090c0e"
              : "#8c969e",
        );
        material.metalness = 0.65;
        material.roughness = 0.4;
        o.material = material;
      }
    });
    const mixer = new THREE.AnimationMixer(model);
    const clip = animations.find((a) => a.name === "Walking");
    if (!clip) throw new Error("Guardian walking animation is missing");
    const hand = model.getObjectByName("Palm1R")!;
    return { model, mixer, clip, hand };
  }, [scene, animations]);
  useLayoutEffect(() => {
    // Pair setup with cleanup so React's effect replay restarts the walk.
    const action = rig.mixer.clipAction(rig.clip).reset().play();
    gait.current = action;
    rig.mixer.update(0);
    return () => {
      gait.current = null;
      action.stop();
      rig.mixer.uncacheRoot(rig.model);
      rig.model.traverse((o) => {
        if (o instanceof THREE.Mesh) (o.material as THREE.Material).dispose();
      });
    };
  }, [rig]);
  useFrame((_, delta) => {
    if (!root.current || !gait.current?.isRunning() || complete.current) return;
    const step = Math.min(delta, 0.05, 4.4 - elapsed.current);
    const distance = viewport.width + 2;
    elapsed.current += step;
    // Ground-contact foot travel is ~3.1 model units per second at base gait.
    // Scale clip playback with traversal speed instead of sliding the pose.
    rig.mixer.update((step * (distance / 4.4)) / 1.48);
    root.current.position.x = distance * (elapsed.current / 4.4 - 0.5);
    if (elapsed.current >= 4.4) {
      complete.current = true;
      onComplete();
    }
  });
  return (
    <group
      ref={root}
      position={[-5, -1.55, 0]}
      scale={0.48}
      rotation={[0, Math.PI / 2, 0]}
    >
      <primitive object={rig.model} />
      {createPortal(
        <group scale={0.01} rotation={[0, 0, 0.15]} position={[0, 0, 0.0015]}>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.6, 8]} />
            <meshStandardMaterial color="#101010" />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <boxGeometry args={[0.7, 0.12, 0.16]} />
            <meshStandardMaterial color="#69747d" />
          </mesh>
          <mesh position={[0, 1.3, 0]}>
            <boxGeometry args={[0.12, 2.3, 0.07]} />
            <meshStandardMaterial
              color="#bec8d0"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 2.47, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.085, 0.085, 0.05]} />
            <meshStandardMaterial color="#00bfff" />
          </mesh>
        </group>,
        rig.hand,
      )}
    </group>
  );
}
function GuardianFailure({ finish }: { finish: () => void }) {
  useEffect(finish, [finish]);
  return null;
}
export default function Guardian({ onComplete }: { onComplete?: () => void }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(() => !reduced && webGLAvailable());
  const [leaving, setLeaving] = useState(false);
  const finish = useRef<() => void>(() => {});
  useEffect(() => {
    if (reduced || !active) onComplete?.();
  }, [active, reduced, onComplete]);
  useEffect(() => {
    if (reduced || !active) return;
    let fade: ReturnType<typeof setTimeout>;
    let stopped = false;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      setLeaving(true);
      fade = setTimeout(() => {
        setActive(false);
      }, 200);
    };
    finish.current = stop;
    const hidden = () => {
      if (document.hidden) stop();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") stop();
    };
    window.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", hidden);
    // Finish if the model/context cannot load; normal completion is driven
    // by the actual animation frames, rather than time spent downloading.
    const timer = setTimeout(stop, 12000);
    return () => {
      clearTimeout(timer);
      clearTimeout(fade);
      window.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [active, reduced]);
  if (reduced || !active) return null;
  return createDomPortal(
    <div className={`guardian ${leaving ? "leaving" : ""}`} aria-hidden="true">
      <GraphicsBoundary
        fallback={<GuardianFailure finish={() => finish.current()} />}
      >
        <Canvas
          dpr={1}
          camera={{ position: [0, 1, 9], fov: 35 }}
          gl={{ alpha: true, antialias: false }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              "webglcontextlost",
              () => finish.current(),
              { once: true },
            );
          }}
        >
          <ambientLight intensity={2} />
          <directionalLight position={[0, 5, 5]} intensity={4} />
          <Suspense fallback={null}>
            <Robot onComplete={() => finish.current()} />
          </Suspense>
        </Canvas>
      </GraphicsBoundary>
    </div>,
    document.body,
  );
}
