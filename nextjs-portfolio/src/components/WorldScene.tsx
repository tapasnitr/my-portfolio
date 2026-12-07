"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Line } from "@react-three/drei";
import { CatmullRomCurve3, Group, MathUtils, Mesh, Vector3 } from "three";
import { stations } from "@/data/stations";

// Node 0 sits to the right so the hero text stays clear; the rest weave gently.
const points = stations.map((_, i) => new Vector3(i === 0 ? 4.5 : i % 2 ? -1.5 : 1.5, 0, -i * 16));

function Block({ at, size, color = "#0e7490" }: { at: [number, number, number]; size: [number, number, number]; color?: string }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} transparent opacity={0.85} />
      <Edges color="#67e8f9" />
    </mesh>
  );
}

function Disc({ y }: { y: number }) {
  return (
    <mesh position={[0, y, 0]}>
      <cylinderGeometry args={[1.4, 1.4, 0.6, 40]} />
      <meshStandardMaterial color="#4c1d95" emissive="#6d28d9" emissiveIntensity={0.3} />
      <Edges color="#c4b5fd" />
    </mesh>
  );
}

// One recognisable shape per node.
function Shape({ id }: { id: string }) {
  switch (id) {
    case "top": // the hero has its own devices (DeviceScene)
      return null;
    case "services": // gateway rings
      return [1.8, 1.25, 0.7].map((r) => (
        <mesh key={r}>
          <torusGeometry args={[r, 0.09, 16, 64]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.8} />
        </mesh>
      ));
    case "work": // cluster of services
      return [-1.4, 0, 1.4].flatMap((x) =>
        [-0.7, 0.7].map((y) => <Block key={`${x}${y}`} at={[x, y, 0]} size={[1, 1, 1]} color={x ? "#0e7490" : "#6d28d9"} />),
      );
    case "skills": // stacked layers
      return [-1, -0.3, 0.4, 1.1].map((y, i) => (
        <Block key={y} at={[0, y, 0]} size={[3.2 - i * 0.4, 0.35, 2 - i * 0.2]} color={i % 2 ? "#6d28d9" : "#0e7490"} />
      ));
    case "about": // database
      return [-0.8, 0, 0.8].map((y) => <Disc key={y} y={y} />);
    case "process": // pipeline
      return (
        <>
          <Block at={[0, 0, 0]} size={[5, 0.08, 0.08]} />
          {[-2.1, -0.7, 0.7, 2.1].map((x) => (
            <Block key={x} at={[x, 0, 0]} size={[0.8, 0.8, 0.8]} />
          ))}
        </>
      );
    default: // response
      return (
        <mesh>
          <icosahedronGeometry args={[1.7, 0]} />
          <meshStandardMaterial color="#065f46" emissive="#10b981" emissiveIntensity={0.35} />
          <Edges color="#6ee7b7" />
        </mesh>
      );
  }
}

function Station({ id, position }: { id: string; position: Vector3 }) {
  const spin = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (spin.current) {
      spin.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.5;
      spin.current.position.y = Math.sin(clock.elapsedTime + position.z) * 0.15;
    }
  });
  return (
    <group position={position}>
      <group ref={spin}>
        <Shape id={id} />
      </group>
      {id !== "top" && (
        <mesh position={[0, -1.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.6, 2.7, 64]} />
          <meshBasicMaterial color="#1e3a5f" />
        </mesh>
      )}
    </group>
  );
}

// Where the page is, as a station index with fractions while travelling between two.
function scrollStation() {
  const anchors = stations.map((s, i) => {
    const gap = i && document.getElementById(`node-${s.id}`);
    if (!gap) return 0;
    const r = gap.getBoundingClientRect();
    return r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
  });
  const y = window.scrollY;
  let i = 0;
  while (i < anchors.length - 1 && y >= anchors[i + 1]) i++;
  if (i === anchors.length - 1) return i;
  // stay on a node while its section is being read, travel during the last screen
  const travel = Math.min(window.innerHeight, anchors[i + 1] - anchors[i]);
  return i + MathUtils.smoothstep(y, anchors[i + 1] - travel, anchors[i + 1]);
}

function Journey() {
  const current = useRef(0);
  const packets = useRef<(Mesh | null)[]>([]);
  const curve = useMemo(() => new CatmullRomCurve3(points), []);
  const target = useMemo(() => new Vector3(), []);

  useFrame(({ camera, clock }, delta) => {
    current.current = MathUtils.damp(current.current, scrollStation(), 4, delta);
    const i = Math.min(Math.floor(current.current), points.length - 2);
    target.lerpVectors(points[i], points[i + 1], current.current - i);
    // on the hero the camera looks straight ahead, leaving the first node on the right
    target.x *= Math.min(current.current, 1);
    camera.position.set(target.x, target.y + 2.2, target.z + 10);
    camera.lookAt(target);

    packets.current.forEach((m, n) => {
      if (m) curve.getPointAt((clock.elapsedTime * 0.04 + n / packets.current.length) % 1, m.position);
    });
  });

  return (
    <>
      <Line points={curve.getPoints(200)} color="#155e75" lineWidth={2} />
      {Array.from({ length: 14 }, (_, n) => (
        <mesh key={n} ref={(m) => void (packets.current[n] = m)}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshBasicMaterial color="#c4b5fd" />
        </mesh>
      ))}
      {stations.map((s, i) => (
        <Station key={s.id} id={s.id} position={points[i]} />
      ))}
      <gridHelper args={[240, 120, "#16233a", "#0f1626"]} position={[0, -3, -48]} />
    </>
  );
}

export default function WorldScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.2, 10], fov: 45 }}>
      <fog attach="fog" args={["#07070c", 10, 30]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 4]} intensity={1.5} />
      <Journey />
    </Canvas>
  );
}
