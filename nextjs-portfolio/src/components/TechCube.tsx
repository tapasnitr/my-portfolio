import { FaDatabase, FaDocker, FaNodeJs, FaReact } from "react-icons/fa";

// Decorative: React, Node.js, database and Docker on a turning cube.
export default function TechCube() {
  return (
    <span className="cube shrink-0" aria-hidden="true">
      {[FaReact, FaNodeJs, FaDatabase, FaDocker].map((Icon, side) => (
        <span key={side} style={{ "--side": side } as React.CSSProperties}>
          <Icon className="h-[0.8em] w-[0.8em]" />
        </span>
      ))}
    </span>
  );
}
