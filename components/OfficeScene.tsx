"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

/* Contact page 3D: two soft white characters in a small office diorama.
   They have turned their chairs away from their computers and wave "hi"
   at each other, taking turns. Original characters (egg head, dot eyes,
   small smile), only paper / ink / cobalt. */

const H = 0.9; // seat height
const C = { body: "#f7f8fa", ink: "#111827", chair: "#1b2230", desk: "#ffffff", leg: "#2a3140", cobalt: "#2747F5" };

type Mats = Record<keyof typeof C, THREE.MeshStandardMaterial>;

function useMats(): Mats {
  return useMemo(() => {
    const m = {} as Mats;
    (Object.keys(C) as (keyof typeof C)[]).forEach((k) => {
      m[k] = new THREE.MeshStandardMaterial({ color: C[k], roughness: k === "ink" || k === "chair" ? 0.45 : 0.6 });
    });
    m.cobalt.emissive = new THREE.Color(C.cobalt);
    m.cobalt.emissiveIntensity = 0.15;
    return m;
  }, []);
}

/* how much each character is waving at time t (0..1), taking turns */
const CYCLE = 5.2;
function waveAmount(t: number, offset: number) {
  const p = (((t + offset) % CYCLE) + CYCLE) % CYCLE;
  const up = THREE.MathUtils.smoothstep(p, 0, 0.45);
  const down = 1 - THREE.MathUtils.smoothstep(p, 2.4, 2.9);
  return Math.min(up, down);
}

function Character({
  mats,
  position,
  rotY,
  waveArm,
  offset,
  headset,
  headRef,
  still,
}: {
  mats: Mats;
  position: [number, number, number];
  rotY: number;
  waveArm: 1 | -1;
  offset: number;
  headset?: boolean;
  headRef: RefObject<THREE.Object3D | null>;
  still: boolean;
}) {
  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const wave = useRef<THREE.Group>(null);
  const rest = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = still ? 1 : clock.elapsedTime;
    const w = still ? 1 : waveAmount(t, offset);
    if (torso.current) torso.current.position.y = Math.sin(t * 1.6 + offset) * 0.015;
    if (head.current) {
      head.current.rotation.z = -waveArm * 0.12 * w + Math.sin(t * 1.1 + offset) * 0.03;
      head.current.rotation.x = -0.08 * w;
      head.current.rotation.y = -waveArm * 0.5;
    }
    if (wave.current) {
      wave.current.rotation.z = waveArm * (THREE.MathUtils.lerp(0.18, 2.7, w) + Math.sin(t * 11) * 0.34 * w);
      wave.current.rotation.x = THREE.MathUtils.lerp(-0.45, 0.1, w);
    }
  });

  const Arm = ({ side, groupRef }: { side: 1 | -1; groupRef: RefObject<THREE.Group | null> }) => (
    <group ref={groupRef} position={[side * 0.47, H + 0.8, 0]} rotation={[-0.45, 0, side * 0.18]}>
      <mesh position={[0, -0.34, 0]} castShadow material={mats.body}>
        <capsuleGeometry args={[0.11, 0.5, 6, 14]} />
      </mesh>
      <mesh position={[0, -0.7, 0]} castShadow material={mats.body}>
        <sphereGeometry args={[0.13, 18, 14]} />
      </mesh>
    </group>
  );

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* swivel chair */}
      <mesh position={[0, H - 0.08, 0]} castShadow receiveShadow material={mats.chair}>
        <cylinderGeometry args={[0.52, 0.5, 0.12, 32]} />
      </mesh>
      <mesh position={[0, H + 0.42, -0.5]} rotation={[-0.12, 0, 0]} castShadow material={mats.chair}>
        <boxGeometry args={[0.92, 0.85, 0.1]} />
      </mesh>
      <mesh position={[0, (H - 0.14) / 2 + 0.1, 0]} material={mats.leg}>
        <cylinderGeometry args={[0.05, 0.05, H - 0.2, 12]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <mesh position={[0, 0.1, 0.24]} castShadow material={mats.leg}>
              <boxGeometry args={[0.07, 0.05, 0.48]} />
            </mesh>
            <mesh position={[0, 0.05, 0.46]} material={mats.ink}>
              <sphereGeometry args={[0.05, 10, 8]} />
            </mesh>
          </group>
        );
      })}

      {/* legs (seated) */}
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.2, H + 0.12, 0.28]} rotation={[Math.PI / 2, 0, 0]} castShadow material={mats.body}>
            <capsuleGeometry args={[0.17, 0.42, 6, 14]} />
          </mesh>
          <mesh position={[s * 0.2, H - 0.32, 0.6]} castShadow material={mats.body}>
            <capsuleGeometry args={[0.15, 0.5, 6, 14]} />
          </mesh>
          <mesh position={[s * 0.2, 0.1, 0.7]} scale={[1, 0.6, 1.45]} castShadow material={mats.body}>
            <sphereGeometry args={[0.15, 16, 12]} />
          </mesh>
        </group>
      ))}

      {/* body */}
      <group ref={torso}>
        <mesh position={[0, H + 0.55, 0]} scale={[0.95, 1.15, 0.82]} castShadow material={mats.body}>
          <sphereGeometry args={[0.5, 32, 24]} />
        </mesh>
        <Arm side={waveArm} groupRef={wave} />
        <Arm side={(waveArm * -1) as 1 | -1} groupRef={rest} />

        {/* head */}
        <group ref={head} position={[0, H + 1.12, 0]}>
          <group position={[0, 0.3, 0]} ref={headRef as RefObject<THREE.Group>}>
            <mesh scale={[1, 1.12, 1]} castShadow material={mats.body}>
              <sphereGeometry args={[0.52, 36, 28]} />
            </mesh>
            {[1, -1].map((s) => (
              <mesh key={s} position={[s * 0.17, 0.08, 0.47]} scale={[1, 1.5, 0.6]} material={mats.ink}>
                <sphereGeometry args={[0.062, 14, 10]} />
              </mesh>
            ))}
            <mesh position={[0, -0.13, 0.49]} rotation={[0.25, 0, Math.PI]} material={mats.ink}>
              <torusGeometry args={[0.085, 0.018, 8, 20, Math.PI]} />
            </mesh>
            {headset && (
              <group>
                <mesh rotation={[0, 0, 0]} position={[0, 0.02, 0]} material={mats.cobalt}>
                  <torusGeometry args={[0.56, 0.035, 10, 40, Math.PI]} />
                </mesh>
                {[1, -1].map((s) => (
                  <mesh key={s} position={[s * 0.53, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.cobalt}>
                    <cylinderGeometry args={[0.13, 0.13, 0.1, 20]} />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        </group>
      </group>
    </group>
  );
}

function Desk({ mats, x, flip, extra }: { mats: Mats; x: number; flip: 1 | -1; extra: "mug" | "plant" }) {
  /* desk runs along z; monitor faces the middle of the room */
  return (
    <group position={[x, 0, -0.35]}>
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow material={mats.desk}>
        <boxGeometry args={[1.25, 0.08, 2.6]} />
      </mesh>
      {[
        [0.55, 1.2],
        [-0.55, 1.2],
        [0.55, -1.2],
        [-0.55, -1.2],
      ].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.73, lz]} castShadow material={mats.leg}>
          <boxGeometry args={[0.06, 1.46, 0.06]} />
        </mesh>
      ))}
      {/* monitor */}
      <group position={[-flip * 0.3, 0, -0.25]} rotation={[0, flip * Math.PI / 2, 0]}>
        <mesh position={[0, 1.56, 0]} castShadow material={mats.leg}>
          <boxGeometry args={[0.45, 0.04, 0.3]} />
        </mesh>
        <mesh position={[0, 1.78, -0.05]} material={mats.leg}>
          <boxGeometry args={[0.08, 0.42, 0.05]} />
        </mesh>
        <mesh position={[0, 2.35, 0]} castShadow material={mats.ink}>
          <boxGeometry args={[1.55, 0.95, 0.07]} />
        </mesh>
        <mesh position={[0, 2.35, 0.037]} material={mats.cobalt}>
          <planeGeometry args={[1.45, 0.85]} />
        </mesh>
        {[0.25, 0.12, -0.01, -0.14, -0.27].map((y, i) => (
          <mesh key={i} position={[-0.55 + (i % 3) * 0.08 + ((i * 0.37) % 0.3) * 0.4 + 0.35, 2.35 + y, 0.04]} material={mats.body}>
            <planeGeometry args={[0.7 - (i % 3) * 0.18, 0.05]} />
          </mesh>
        ))}
      </group>
      {/* keyboard */}
      <mesh position={[flip * 0.1, 1.56, -0.25]} castShadow material={mats.body}>
        <boxGeometry args={[0.32, 0.035, 0.9]} />
      </mesh>
      {extra === "mug" ? (
        <group position={[flip * 0.25, 1.54, 0.85]}>
          <mesh position={[0, 0.13, 0]} castShadow material={mats.cobalt}>
            <cylinderGeometry args={[0.11, 0.1, 0.26, 20]} />
          </mesh>
          <mesh position={[flip * 0.12, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.cobalt}>
            <torusGeometry args={[0.06, 0.018, 8, 16]} />
          </mesh>
        </group>
      ) : (
        <group position={[flip * 0.15, 1.54, 0.9]}>
          <mesh position={[0, 0.14, 0]} castShadow material={mats.body}>
            <cylinderGeometry args={[0.16, 0.12, 0.28, 20]} />
          </mesh>
          {[
            [0, 0.42, 0, 0],
            [0.1, 0.36, 0.05, -0.6],
            [-0.1, 0.38, -0.04, 0.6],
          ].map(([lx, ly, lz, r], i) => (
            <mesh key={i} position={[lx, ly, lz]} rotation={[0, 0, r]} scale={[0.5, 1, 0.5]} castShadow material={mats.ink}>
              <sphereGeometry args={[0.2, 14, 12]} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function Scene({ bubbles, still }: { bubbles: RefObject<(HTMLDivElement | null)[]>; still: boolean }) {
  const mats = useMats();
  const root = useRef<THREE.Group>(null);
  const headL = useRef<THREE.Object3D>(null);
  const headR = useRef<THREE.Object3D>(null);
  const pointer = useRef(0);
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    camera.lookAt(0, 1.45, 0);
    const on = (e: PointerEvent) => (pointer.current = (e.clientX / window.innerWidth) * 2 - 1);
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [camera]);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (root.current && !still) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.current * 0.22, 3, dt);
    }
    /* keep the speech bubbles above the heads */
    [headL, headR].forEach((h, i) => {
      const el = bubbles.current?.[i];
      if (!h.current || !el) return;
      h.current.getWorldPosition(v);
      v.y += 0.85;
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width;
      const y = (-v.y * 0.5 + 0.5) * size.height;
      const w = still ? 1 : waveAmount(t, i === 0 ? 0 : -2.6);
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%) scale(${0.6 + 0.4 * w})`;
      el.style.opacity = String(w);
    });
  });

  return (
    <group ref={root}>
      {/* no visible floor: only the soft shadows land on the page */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.13} />
      </mesh>
      <Desk mats={mats} x={-2.75} flip={1} extra="mug" />
      <Desk mats={mats} x={2.75} flip={-1} extra="plant" />
      <Character mats={mats} position={[-1.15, 0, 0.35]} rotY={0.5} waveArm={-1} offset={0} headset headRef={headL} still={still} />
      <Character mats={mats} position={[1.15, 0, 0.35]} rotY={-0.5} waveArm={1} offset={-2.6} headRef={headR} still={still} />
    </group>
  );
}

export default function OfficeScene({ active, still }: { active: boolean; still: boolean }) {
  const bubbles = useRef<(HTMLDivElement | null)[]>([]);
  return (
    <div className="relative size-full">
      <Canvas
        shadows
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 4.6, 12.8], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <hemisphereLight args={["#ffffff", "#cfd3da", 1.6]} />
        <directionalLight
          position={[4, 9, 6]}
          intensity={1.8}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-bias={-0.0005}
        />
        <Scene bubbles={bubbles} still={still} />
      </Canvas>
      {["Hi!", "Hello!"].map((t, i) => (
        <div
          key={t}
          ref={(el) => {
            bubbles.current[i] = el;
          }}
          className="pointer-events-none absolute left-0 top-0 rounded-full border border-ink/10 bg-paper px-4 py-2 font-display text-[15px] font-semibold text-ink opacity-0 shadow-[0_10px_30px_-12px_rgba(17,24,39,0.35)]"
          aria-hidden
        >
          {t}
        </div>
      ))}
    </div>
  );
}
