"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, RoundedBox } from "@react-three/drei";
import { CatmullRomCurve3, Group, Mesh, Vector3 } from "three";
import { edgesOf, type Diagram, type Flow } from "@/data/architecture";

type Props = { diagram: Diagram; flow: Flow; running: boolean; onHover: (id: string | null) => void };

function positions({ nodes }: Diagram) {
  const midCol = Math.max(...nodes.map((n) => n.col)) / 2;
  const midRow = Math.max(...nodes.map((n) => n.row)) / 2;
  return Object.fromEntries(nodes.map((n) => [n.id, new Vector3((n.col - midCol) * 2.1, 0, (n.row - midRow) * 2)]));
}

function Packets({ points }: { points: Vector3[] }) {
  const refs = useRef<(Mesh | null)[]>([]);
  // tension 0 keeps the curve close to the straight connections
  const curve = new CatmullRomCurve3(points, false, "catmullrom", 0);

  useFrame(({ clock }) => {
    refs.current.forEach((m, i) => {
      if (m) curve.getPointAt((clock.elapsedTime * 0.22 + i / 4) % 1, m.position);
    });
  });

  return [0, 1, 2, 3].map((i) => (
    <mesh key={i} ref={(m) => void (refs.current[i] = m)}>
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshBasicMaterial color="#c4b5fd" toneMapped={false} />
    </mesh>
  ));
}

function System({ diagram, flow, onHover }: Omit<Props, "running">) {
  const group = useRef<Group>(null);
  const pos = positions(diagram);

  useFrame(({ pointer, viewport }) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += (pointer.x * 0.18 - g.rotation.y) * 0.04;
    g.rotation.x += (-pointer.y * 0.08 - g.rotation.x) * 0.04;
    g.scale.setScalar(Math.min(1, viewport.width / 10.5));
  });

  return (
    <group ref={group}>
      {edgesOf(diagram).map(([a, b]) => (
        <Line key={a + b} points={[pos[a], pos[b]]} color="#334155" lineWidth={1} />
      ))}
      <Line points={flow.path.map((id) => pos[id])} color="#22d3ee" lineWidth={2.5} />
      <Packets key={flow.id} points={flow.path.map((id) => pos[id])} />
      {diagram.nodes.map((n) => {
        const on = flow.path.includes(n.id);
        return (
          <group key={n.id} position={pos[n.id]}>
            <RoundedBox
              args={[1.15, 0.45, 0.85]}
              radius={0.08}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHover(n.id);
              }}
              onPointerOut={() => onHover(null)}
            >
              <meshStandardMaterial
                color={on ? "#155e75" : "#475569"}
                emissive={on ? "#0891b2" : "#1e293b"}
                emissiveIntensity={0.45}
                metalness={0.5}
                roughness={0.35}
              />
            </RoundedBox>
            <Html center position={[0, 0.6, 0]} zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
              <span className="whitespace-nowrap rounded-md border border-white/10 bg-black/70 px-2 py-0.5 text-xs text-slate-200">
                {n.label}
              </span>
            </Html>
          </group>
        );
      })}
      <gridHelper args={[16, 24, "#1e293b", "#111827"]} position={[0, -0.6, 0]} />
    </group>
  );
}

export default function SystemScene({ running, ...props }: Props) {
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 5.2, 6.8], fov: 42 }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      aria-label="Animated 3D system architecture"
    >
      <ambientLight intensity={1} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <pointLight position={[-4, 2, -2]} intensity={20} color="#8b5cf6" />
      <System {...props} />
    </Canvas>
  );
}
