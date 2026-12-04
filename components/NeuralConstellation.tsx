"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------
   Neural Constellation
   Phase 1 (Learn):   a slow star field (data).
   Phase 2 (Predict): stars gather into a neural network.
   Phase 3 (Ship):    a cobalt signal sweeps input → output.
   All animation runs on the GPU in custom shaders.
------------------------------------------------------------ */

const LAYERS = [9, 15, 20, 15, 9, 3];
const COBALT = new THREE.Color("#2747F5");
const WHITE = new THREE.Color("#ffffff");

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildGraph() {
  const r = rng(7);
  const nodes: { p: THREE.Vector3; layer: number }[] = [];
  const spanX = 13;
  LAYERS.forEach((n, li) => {
    const x = -spanX / 2 + (spanX * li) / (LAYERS.length - 1);
    const radius = 0.55 + Math.sqrt(n) * 0.78;
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + li; // golden angle spiral
      const rr = radius * Math.sqrt((i + 0.5) / n);
      nodes.push({ p: new THREE.Vector3(x + (r() - 0.5) * 0.5, Math.cos(a) * rr, Math.sin(a) * rr), layer: li });
    }
  });
  const edges: [number, number][] = [];
  let start = 0;
  LAYERS.forEach((n, li) => {
    if (li === LAYERS.length - 1) return;
    const next = start + n;
    const nn = LAYERS[li + 1];
    for (let i = 0; i < n; i++) {
      const k = li >= LAYERS.length - 2 ? nn : 3;
      const picked = new Set<number>();
      while (picked.size < Math.min(k, nn)) picked.add(Math.floor(r() * nn));
      picked.forEach((j) => edges.push([start + i, next + j]));
    }
    start = next;
  });
  return { nodes, edges };
}

const particleVert = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uShip;
  uniform float uPixel;
  attribute vec3 aStar;
  attribute float aDelay;
  attribute float aSize;
  attribute float aSeed;
  attribute float aLayerX;
  varying float vAlpha;
  varying float vCobalt;

  void main() {
    float t = clamp((uMorph - aDelay * 0.35) / 0.65, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);

    // star field drifts slowly
    vec3 star = aStar;
    float ang = uTime * 0.02 + aSeed * 0.0;
    star.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * star.xz;

    // network position breathes a little
    vec3 net = position + 0.06 * vec3(sin(uTime * 1.3 + aSeed * 20.0), cos(uTime * 1.1 + aSeed * 13.0), sin(uTime * 0.9 + aSeed * 7.0));

    // on the way, particles swirl
    vec3 mid = mix(star, net, t);
    mid.y += sin(t * 3.14159) * (aSeed - 0.5) * 2.0;
    vec4 mv = modelViewMatrix * vec4(mid, 1.0);
    gl_Position = projectionMatrix * mv;

    float twinkle = 0.55 + 0.45 * sin(uTime * (1.0 + aSeed * 2.5) + aSeed * 40.0);
    vAlpha = mix(twinkle, 1.0, t);

    // signal wave: sweeps across layers (x from -6.5 to 6.5)
    float wave = uShip * 17.0 - 8.5;
    float front = smoothstep(wave + 0.6, wave - 0.6, aLayerX);
    float pulse = exp(-pow((aLayerX - wave) * 1.4, 2.0));
    vCobalt = clamp(front * 0.85 + pulse, 0.0, 1.0) * t;

    gl_PointSize = aSize * uPixel * (1.0 + pulse * 1.8 * t) * (46.0 / -mv.z);
  }
`;

const particleFrag = /* glsl */ `
  uniform vec3 uWhite;
  uniform vec3 uCobalt;
  varying float vAlpha;
  varying float vCobalt;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.18, 0.0, d);
    float halo = pow(smoothstep(0.5, 0.0, d), 2.2);
    vec3 glow = mix(uCobalt * 1.7, vec3(0.55, 0.65, 1.0), 0.35);
    vec3 c = mix(uWhite, glow, vCobalt);
    c += core * mix(0.25, 0.6, vCobalt);
    gl_FragColor = vec4(c, (halo * 0.85 + core * 0.6) * vAlpha);
  }
`;

const pulseVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  attribute vec3 aB;
  attribute float aPhase;
  attribute float aSpeed;
  varying float vLife;
  void main() {
    float f = fract(uTime * aSpeed + aPhase);
    vec3 p = mix(position, aB, f);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vLife = sin(f * 3.14159);
    gl_PointSize = 9.0 * uPixel * (22.0 / -mv.z);
  }
`;

const pulseFrag = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uCobalt;
  varying float vLife;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.5);
    vec3 c = mix(vec3(0.3, 0.42, 1.0) * 1.6, vec3(1.0), smoothstep(0.2, 0.0, d));
    gl_FragColor = vec4(c, a * vLife * uOpacity);
  }
`;

function Scene({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null);
  const { size, viewport } = useThree();
  const { nodes, edges } = useMemo(buildGraph, []);

  const particles = useMemo(() => {
    const r = rng(42);
    const COUNT = 7200;
    const pos = new Float32Array(COUNT * 3);
    const star = new Float32Array(COUNT * 3);
    const delay = new Float32Array(COUNT);
    const sz = new Float32Array(COUNT);
    const seed = new Float32Array(COUNT);
    const lx = new Float32Array(COUNT);
    const tmp = new THREE.Vector3();
    for (let i = 0; i < COUNT; i++) {
      // target: node cluster (55%) or a dot along an edge (45%)
      if (r() < 0.55) {
        const n = nodes[Math.floor(r() * nodes.length)];
        const j = 0.16 * Math.cbrt(r());
        tmp.set(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(j).add(n.p);
        sz[i] = 1.4 + r() * 1.8;
      } else {
        const [a, b] = edges[Math.floor(r() * edges.length)];
        tmp.copy(nodes[a].p).lerp(nodes[b].p, r());
        sz[i] = 0.6 + r() * 0.8;
      }
      pos.set([tmp.x, tmp.y, tmp.z], i * 3);
      lx[i] = tmp.x;
      // star: wide flattened sphere, denser in a band like the milky way
      const u = r() * 2 - 1;
      const th = r() * Math.PI * 2;
      const rad = 6 + Math.pow(r(), 0.6) * 16;
      const s = Math.sqrt(1 - u * u);
      star.set([Math.cos(th) * s * rad, u * rad * 0.45 + (r() - 0.5) * 2.5, Math.sin(th) * s * rad - 4], i * 3);
      delay[i] = r();
      seed[i] = r();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aStar", new THREE.BufferAttribute(star, 3));
    g.setAttribute("aDelay", new THREE.BufferAttribute(delay, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(sz, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aLayerX", new THREE.BufferAttribute(lx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
    return g;
  }, [nodes, edges]);

  const lines = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      arr.set([nodes[a].p.x, nodes[a].p.y, nodes[a].p.z, nodes[b].p.x, nodes[b].p.y, nodes[b].p.z], i * 6);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [nodes, edges]);

  const pulses = useMemo(() => {
    const r = rng(99);
    const P = 320;
    const a = new Float32Array(P * 3);
    const b = new Float32Array(P * 3);
    const ph = new Float32Array(P);
    const sp = new Float32Array(P);
    for (let i = 0; i < P; i++) {
      const [x, y] = edges[Math.floor(r() * edges.length)];
      a.set(nodes[x].p.toArray(), i * 3);
      b.set(nodes[y].p.toArray(), i * 3);
      ph[i] = r();
      sp[i] = 0.25 + r() * 0.45;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    g.setAttribute("aB", new THREE.BufferAttribute(b, 3));
    g.setAttribute("aPhase", new THREE.BufferAttribute(ph, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(sp, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    return g;
  }, [nodes, edges]);

  const pMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: particleVert,
        fragmentShader: particleFrag,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uShip: { value: 0 },
          uPixel: { value: 1 },
          uWhite: { value: WHITE },
          uCobalt: { value: COBALT },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );
  const pulseMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: pulseVert,
        fragmentShader: pulseFrag,
        uniforms: { uTime: { value: 0 }, uPixel: { value: 1 }, uOpacity: { value: 0 }, uCobalt: { value: COBALT } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );
  const lineMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
    []
  );

  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const smooth = useRef(0);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const pr = state.gl.getPixelRatio();
    // ease the scroll value so the morph feels weighty
    smooth.current += (progress.get() - smooth.current) * Math.min(1, dt * 3.5);
    const p = smooth.current;
    const morph = THREE.MathUtils.smoothstep(p, 0.12, 0.55);
    const ship = THREE.MathUtils.smoothstep(p, 0.62, 0.95);

    pMat.uniforms.uTime.value = t;
    pMat.uniforms.uMorph.value = morph;
    pMat.uniforms.uShip.value = ship;
    pMat.uniforms.uPixel.value = pr;
    pulseMat.uniforms.uTime.value = t * (1 + ship * 1.5);
    pulseMat.uniforms.uPixel.value = pr;
    pulseMat.uniforms.uOpacity.value = THREE.MathUtils.smoothstep(morph, 0.7, 1);
    lineMat.opacity = morph * 0.1 + ship * 0.06;

    const g = group.current;
    if (g) {
      const targetY = mouse.current.x * 0.35 + (1 - morph) * t * 0.04 - 0.35 + p * 0.7;
      const targetX = mouse.current.y * 0.18 + 0.12;
      g.rotation.y += (targetY - g.rotation.y) * 0.05;
      g.rotation.x += (targetX - g.rotation.x) * 0.05;
    }
  });

  // fit network to screen width
  const mobile = size.width < 768;
  const scale = mobile ? Math.min(1, viewport.width / 15.5) * 1.2 : Math.min(1.2, viewport.width / 15.5) * 0.96;

  return (
    <group ref={group} scale={scale} position={mobile ? [0, 1.5, 0] : [1.4, 0.6, 0]}>
      <points geometry={particles} material={pMat} />
      <lineSegments geometry={lines} material={lineMat} />
      <points geometry={pulses} material={pulseMat} />
    </group>
  );
}

export default function NeuralConstellation({ progress, active }: { progress: MotionValue<number>; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 17], fov: 42 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <Scene progress={progress} />
    </Canvas>
  );
}
