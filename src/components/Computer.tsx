import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { GraphicsBoundary, webGLAvailable } from "./GraphicsBoundary";
import { useReducedMotion } from "./hooks";
function Model({
  target,
  enabled,
  onOpen,
}: {
  target: React.RefObject<{ x: number; y: number }>;
  enabled: boolean;
  onOpen: () => void;
}) {
  const { scene } = useLoader(GLTFLoader, "/assets/models/crt.glb");
  const group = useRef<THREE.Group>(null);
  const { invalidate, gl } = useThree();
  const model = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = false;
        object.receiveShadow = false;
        if (import.meta.env.DEV)
          object.onAfterRender = (renderer) => {
            renderer.domElement.dataset.drawCalls = String(
              renderer.info.render.calls,
            );
            renderer.domElement.dataset.triangles = String(
              renderer.info.render.triangles,
            );
          };
      }
    });
    return copy;
  }, [scene]);
  const screen = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 768;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, 1024, 768);
    ctx.fillStyle = "#00bfff";
    ctx.shadowColor = "#00bfff";
    ctx.shadowBlur = 8;
    ctx.font = "bold 35px monospace";
    ctx.fillText("D_CODER OS [Version 1.0]", 48, 90);
    ctx.font = "30px monospace";
    ctx.fillText("All bugs reserved.", 48, 140);
    const prompt = "C:\\Users\\visitor>";
    ctx.fillText(prompt, 48, 235);
    ctx.fillRect(48 + ctx.measureText(prompt).width, 210, 18, 30);
    ctx.shadowBlur = 0;

    for (let y = 0; y < 768; y += 5) {
      ctx.fillStyle = "#00000030";
      ctx.fillRect(0, y, 1024, 1);
    }
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => {
    model.traverse((object) => {
      if (object instanceof THREE.Mesh && object.name.includes("CRT_screen")) {
        // Fit curved rectangular glass into the licensed model's bezel.
        const geometry = new THREE.PlaneGeometry(0.2617, 0.2104, 24, 20);
        const pos = geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i),
            y = pos.getY(i);
          pos.setXYZ(
            i,
            x + 0.00064,
            y + 0.2825,
            0.176 + 0.011 * (1 - (x / 0.131) ** 2) * (1 - (y / 0.1052) ** 2),
          );
        }
        geometry.computeVertexNormals();
        object.geometry = geometry;
        object.material = new THREE.MeshStandardMaterial({
          map: screen,
          emissive: "#a6e5ff",
          emissiveMap: screen,
          emissiveIntensity: 0.7,
          roughness: 0.24,
          metalness: 0.05,
        });
      }
    });
    invalidate();
    return () => {
      model.traverse((object) => {
        if (
          object instanceof THREE.Mesh &&
          object.name.includes("CRT_screen")
        ) {
          object.geometry.dispose();
          (object.material as THREE.Material).dispose();
        }
      });
      screen.dispose();
    };
  }, [model, screen, invalidate]);
  useEffect(() => {
    if (enabled) invalidate();
  }, [enabled, invalidate]);
  useFrame((_, delta) => {
    if (!enabled || !group.current) return;
    const g = group.current;
    const x = target.current.x,
      y = target.current.y;
    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      y,
      8,
      Math.min(delta, 0.05),
    );
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      x,
      8,
      Math.min(delta, 0.05),
    );
    if (Math.abs(g.rotation.y - y) + Math.abs(g.rotation.x - x) > 0.0002)
      invalidate();
    if (import.meta.env.DEV) {
      const el = gl.domElement;
      el.dataset.frames = String(Number(el.dataset.frames || 0) + 1);
    }
  });
  return (
    <group ref={group} rotation={[0, -0.28, 0]} onClick={onOpen}>
      <primitive object={model} scale={7.6} position={[0, -1.6, 0]} />
    </group>
  );
}
export default function Computer({
  onOpen,
  paused,
}: {
  onOpen: () => void;
  paused: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const open = () => {
    trigger.current?.focus({ preventScroll: true });
    onOpen();
  };
  const target = useRef({ x: 0, y: -0.28 });
  const invalidate = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [supported, setSupported] = useState(webGLAvailable);
  const [visible, setVisible] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(!document.hidden);
  const mobile =
    typeof matchMedia !== "undefined" &&
    matchMedia("(max-width: 700px)").matches;
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (ref.current) observer.observe(ref.current);
    const change = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", change);
    };
  }, []);
  const fallback = (
    <div className="computer-fallback">
      <span className="mono">D_CODER OS / GRAPHICS FALLBACK</span>
      <strong>
        HELLO,
        <br />
        HUMAN_
      </strong>
      <p>3D graphics unavailable. The terminal is still open for business.</p>
    </div>
  );
  return (
    <div
      className="computer"
      ref={ref}
      onPointerMove={(event) => {
        if (reduced || paused || event.pointerType === "touch") return;
        const r = event.currentTarget.getBoundingClientRect();
        target.current = {
          x: ((event.clientY - r.top) / r.height - 0.5) * 0.18,
          y: -0.28 + ((event.clientX - r.left) / r.width - 0.5) * 0.4,
        };
        invalidate.current();
      }}
      onPointerLeave={() => {
        target.current = { x: 0, y: -0.28 };
        invalidate.current();
      }}
    >
      <GraphicsBoundary fallback={fallback}>
        {supported ? (
          <Canvas
            camera={{ position: [1.6, 1.3, 8.2], fov: 35 }}
            // The compact CRT stays sharp with antialiasing at native resolution.
            // Avoid oversampling it alongside the cursor and atmosphere layers.
            dpr={1}
            frameloop={
              paused || !visible || !documentVisible ? "never" : "demand"
            }
            gl={{
              antialias: !mobile,
              alpha: true,
              powerPreference: "low-power",
            }}
            onCreated={({ gl, invalidate: draw }) => {
              invalidate.current = draw;
              gl.setClearColor("#050505", 0);
              gl.domElement.addEventListener(
                "webglcontextlost",
                () => setSupported(false),
                { once: true },
              );
            }}
          >
            <ambientLight intensity={1.2} />
            <directionalLight
              position={[-3, 5, 5]}
              color="#f5f5f5"
              intensity={5}
            />
            <directionalLight
              position={[4, 2, -3]}
              color="#b5c8d2"
              intensity={4}
            />
            <directionalLight
              position={[-2, 0, 3]}
              color="#00bfff"
              intensity={0.5}
            />
            <Suspense fallback={null}>
              <Model
                target={target}
                enabled={!paused && visible && documentVisible && !reduced}
                onOpen={open}
              />
            </Suspense>
          </Canvas>
        ) : (
          fallback
        )}
      </GraphicsBoundary>
      <button
        ref={trigger}
        className="computer-trigger"
        onClick={open}
        aria-label="Open terminal"
      >
        <span className="computer-hint" aria-hidden="true">
          Click me
        </span>
      </button>
    </div>
  );
}
