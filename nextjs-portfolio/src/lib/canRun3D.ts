export function canRun3D() {
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return !!document.createElement("canvas").getContext("webgl2");
}
