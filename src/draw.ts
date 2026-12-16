// Small drawing helpers for the 2D props.
export type X = CanvasRenderingContext2D;
export const INK = "#241726";
export const fs = (x: X, c: string) => { x.fillStyle = c; x.fill(); x.stroke(); };
export const ell = (x: X, a: number, b: number, r: number, q: number, c: string, rot = 0) => { x.beginPath(); x.ellipse(a, b, r, q, rot, 0, 7); fs(x, c); };
export const box = (x: X, a: number, b: number, w: number, h: number, r: number, c: string) => { x.beginPath(); x.roundRect(a, b, w, h, r); fs(x, c); };
export const poly = (x: X, p: number[], c: string) => { x.beginPath(); for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); fs(x, c); };
export const line = (x: X, p: number[], w = 13, c = INK) => { x.save(); x.lineWidth = w; x.strokeStyle = c; x.beginPath(); for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke(); x.restore(); };
export const dot = (x: X, a: number, b: number, r: number, c = INK) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
export const words = (x: X, t: string, cx: number, cy: number, w: number, max: number, c = INK) => {
  const L = t.split("|"); let z = Math.min(max, L.length > 1 ? 80 : max); x.font = `800 ${z}px Inter`; while (z > 20 && Math.max(...L.map((l) => x.measureText(l).width)) > w) { z -= 3; x.font = `800 ${z}px Inter`; }
  x.fillStyle = c; L.forEach((l, i) => x.fillText(l, cx, cy + 4 + (i - (L.length - 1) / 2) * z * 1.1));
};
