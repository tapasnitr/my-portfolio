"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, RoundedBox, useTexture } from "@react-three/drei";
import { Group, MathUtils, Mesh, PlaneGeometry, Vector3 } from "three";

type Progress = { current: number };

const COLS = 8;
const ROWS = 5;
const SCREEN = { w: 3.4, h: 2 };

// repeatable pseudo-random scatter
const rand = (n: number) => {
  const x = Math.sin(n * 91.7) * 43758.5;
  return x - Math.floor(x) - 0.5;
};

// A piece that flies in from a scattered position when the page opens.
function Piece({ at, i, children }: { at: [number, number, number]; i: number; children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  const age = useRef(0);
  useFrame((_, delta) => {
    age.current += Math.min(delta, 0.1);
    const t = 1 - MathUtils.smoothstep(age.current, 0.2 + (i % 13) * 0.07, 1.4 + (i % 13) * 0.07);
    ref.current?.position.set(at[0] + rand(i) * 7 * t, at[1] + rand(i + 50) * 5 * t, at[2] + (rand(i + 99) + 0.8) * 4 * t);
    ref.current?.rotation.set(rand(i + 7) * 4 * t, rand(i + 11) * 4 * t, 0);
  });
  return <group ref={ref}>{children}</group>;
}

// The real project screenshot, cut into tiles that assemble on the laptop.
function LaptopScreen() {
  const map = useTexture("/projects/brhad-home.png");
  const tiles = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        const geometry = new PlaneGeometry(SCREEN.w / COLS, SCREEN.h / ROWS);
        const uv = geometry.attributes.uv;
        for (let v = 0; v < uv.count; v++) uv.setXY(v, (c + uv.getX(v)) / COLS, (ROWS - 1 - r + uv.getY(v)) / ROWS);
        const at: [number, number, number] = [
          -SCREEN.w / 2 + (c + 0.5) * (SCREEN.w / COLS),
          SCREEN.h / 2 - (r + 0.5) * (SCREEN.h / ROWS),
          0.07,
        ];
        return { geometry, at };
      }),
    [],
  );
  return tiles.map((t, i) => (
    <Piece key={i} i={i} at={t.at}>
      <mesh geometry={t.geometry}>
        <meshBasicMaterial map={map} toneMapped={false} />
      </mesh>
    </Piece>
  ));
}

function Slab({ size, at, color }: { size: [number, number, number]; at: [number, number, number]; color: string }) {
  return (
    <RoundedBox args={size} position={at} radius={Math.min(...size) / 3}>
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
    </RoundedBox>
  );
}

// A simple app layout that builds itself block by block.
const phoneBlocks: [number, number, number, number, string][] = [
  [0, 0.68, 0.74, 0.2, "#7c3aed"],
  [0, 0.32, 0.74, 0.4, "#0891b2"],
  [-0.19, -0.1, 0.36, 0.34, "#334155"],
  [0.19, -0.1, 0.36, 0.34, "#334155"],
  [0, -0.4, 0.74, 0.16, "#334155"],
  [0, -0.67, 0.5, 0.18, "#10b981"],
];

function Devices() {
  return (
    <group>
      {/* laptop */}
      <Slab size={[3.6, 2.2, 0.1]} at={[0, 0, 0]} color="#334155" />
      <Slab size={[3.9, 0.12, 1.5]} at={[0, -1.17, 0.7]} color="#475569" />
      <Suspense fallback={null}>
        <LaptopScreen />
      </Suspense>
      {/* phone */}
      <group position={[2.25, -0.4, 1.1]} rotation={[0, -0.25, 0]}>
        <Slab size={[0.95, 1.85, 0.09]} at={[0, 0, 0]} color="#1e293b" />
        {phoneBlocks.map(([x, y, w, h, color], i) => (
          <Piece key={i} i={i + 60} at={[x, y, 0.07]}>
            <mesh>
              <planeGeometry args={[w, h]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </Piece>
        ))}
      </group>
    </group>
  );
}

function Label({ title, text, shown }: { title: string; text: string; shown: React.RefObject<HTMLDivElement | null> }) {
  return (
    <Html position={[-3.5, 0, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
      <div ref={shown} style={{ opacity: 0 }} className="w-44 text-right">
        <p className="font-bold text-cyan-300">{title}</p>
        <p className="text-xs text-slate-300">{text}</p>
      </div>
    </Html>
  );
}

function Stage({ progress }: { progress: Progress }) {
  const root = useRef<Group>(null);
  const ui = useRef<Group>(null);
  const api = useRef<Group>(null);
  const data = useRef<Group>(null);
  const links = useRef<Group>(null);
  const packets = useRef<(Mesh | null)[]>([]);
  const labels = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const eased = useRef(0);

  useFrame(({ viewport, pointer, clock }, delta) => {
    eased.current = MathUtils.damp(eased.current, progress.current, 5, delta);
    const p = MathUtils.smoothstep(eased.current, 0.05, 0.85);
    const g = root.current;
    if (!g) return;
    // starts beside the headline, then centres and splits into layers
    const fit = Math.min(1, viewport.width / 11);
    g.position.set(MathUtils.lerp(viewport.width * 0.24, 0.4, p), 0, 0);
    g.scale.setScalar(fit * MathUtils.lerp(0.95, 0.85, p));
    g.rotation.y = MathUtils.lerp(-0.35, -0.5, p) + pointer.x * 0.12;
    g.rotation.x = MathUtils.lerp(0.05, 0.22, p) - pointer.y * 0.05;
    if (ui.current) ui.current.position.y = p * 2;
    for (const [layer, y] of [[api, -0.4], [data, -2.3]] as const) {
      layer.current?.position.setY(y * p);
      layer.current?.scale.setScalar(p);
      if (layer.current) layer.current.visible = p > 0.01;
    }
    if (links.current) links.current.visible = p > 0.8;
    packets.current.forEach((m, i) => m?.position.setY(1 - ((clock.elapsedTime * 0.5 + i / 3) % 1) * 3));
    labels.forEach((l) => l.current && (l.current.style.opacity = String(MathUtils.smoothstep(p, 0.6, 0.95))));
  });

  return (
    <group ref={root}>
      <group ref={ui}>
        <Devices />
        <Label shown={labels[0]} title="Interface" text="Next.js · React · Flutter" />
      </group>
      <group ref={api}>
        <Slab size={[3.6, 0.3, 1.8]} at={[0, 0, 0]} color="#0e7490" />
        {[-1.1, 0, 1.1].map((x) => (
          <Slab key={x} size={[0.8, 0.3, 0.9]} at={[x, 0.32, 0]} color="#22d3ee" />
        ))}
        <Label shown={labels[1]} title="API" text="Node.js · Express · Fastify" />
      </group>
      <group ref={data}>
        {[-1.1, 0, 1.1].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.7, 32]} />
            <meshStandardMaterial color="#7c3aed" metalness={0.4} roughness={0.4} />
          </mesh>
        ))}
        <Label shown={labels[2]} title="Data" text="PostgreSQL · MongoDB · Redis" />
      </group>
      <group ref={links}>
        <Line points={[new Vector3(0, 1, 0), new Vector3(0, -2, 0)]} color="#67e8f9" lineWidth={1.5} />
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(m) => void (packets.current[i] = m)}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color="#c4b5fd" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function DeviceScene({ progress, running }: { progress: Progress; running: boolean }) {
  return (
    <Canvas frameloop={running ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0, 9], fov: 45 }}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} />
      <pointLight position={[-4, 1, 3]} intensity={25} color="#8b5cf6" />
      <Stage progress={progress} />
    </Canvas>
  );
}
