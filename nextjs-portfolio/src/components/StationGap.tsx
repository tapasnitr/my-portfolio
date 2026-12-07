import { stations } from "@/data/stations";

// Open space before a section where its 3D node is in full view. Hidden when 3D is off.
export default function StationGap({ id }: { id: string }) {
  const i = stations.findIndex((s) => s.id === id);
  return (
    <div id={`node-${id}`} className="station-gap" aria-hidden="true">
      <p className="font-mono text-sm text-cyan-300">{stations[i].request}</p>
      <p className="text-3xl font-bold">
        {String(i + 1).padStart(2, "0")} · {stations[i].node}
      </p>
    </div>
  );
}
