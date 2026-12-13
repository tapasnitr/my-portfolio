// One diagram format drives both the 3D hero and the 2D diagrams.
// col runs left to right, row top to bottom. Connections come from the flow paths.

export type ArchNode = { id: string; label: string; info: string; col: number; row: number };
export type Flow = { id: string; label: string; path: string[]; steps: string[] };
export type Diagram = { nodes: ArchNode[]; flows: Flow[] };

export function edgesOf({ flows }: Diagram): [string, string][] {
  const seen = new Map<string, [string, string]>();
  for (const f of flows) {
    for (let i = 1; i < f.path.length; i++) {
      const pair: [string, string] = [f.path[i - 1], f.path[i]];
      seen.set([...pair].sort().join("|"), pair);
    }
  }
  return [...seen.values()];
}
