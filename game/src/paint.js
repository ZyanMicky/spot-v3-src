// paint.js — bold riso-poster shapes: flat fill, thick ink outline, readable small.
const INK = "#14101f";
function shape(ctx, fill, path) { ctx.beginPath(); path(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
function circ(ctx, x, y, r, fill) { shape(ctx, fill, () => ctx.arc(x, y, r, 0, 7)); }
function rect(ctx, x, y, w, h, fill) { shape(ctx, fill, () => ctx.rect(x, y, w, h)); }
function tri(ctx, x, y, w, h, fill) { shape(ctx, fill, () => { ctx.moveTo(x, y - h / 2); ctx.lineTo(x - w / 2, y + h / 2); ctx.lineTo(x + w / 2, y + h / 2); ctx.closePath(); }); }
function starPath(ctx, x, y, r) { ctx.moveTo(x, y - r); for (let i = 1; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.48 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
export function paintScene(ctx, scene, objs, W, H) {
  ctx.fillStyle = scene.sky; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = scene.hill; ctx.beginPath(); ctx.ellipse(W * 0.22, H * 0.86, W * 0.42, H * 0.30, 0, 0, 7); ctx.fill();
  ctx.fillStyle = scene.ground; ctx.fillRect(0, H * 0.82, W, H * 0.18);
  ctx.fillStyle = "rgba(255,255,255,.16)";
  ctx.beginPath(); ctx.arc(W * 0.86, H * 0.16, 74, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(W * 0.10, H * 0.62, 56, 0, 7); ctx.fill();
  for (let gx = 24; gx < W; gx += 44) for (let gy = 22; gy < H * 0.8; gy += 44) {
    ctx.beginPath(); ctx.arc(gx + ((gy / 44) % 2) * 20, gy, 2.4, 0, 7);
    ctx.fillStyle = "rgba(20,16,31,.20)"; ctx.fill(); }
  for (const o of objs) paintObject(ctx, o);
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.strokeRect(3, 3, W - 6, H - 6);
}
export function paintObject(ctx, o) {
  const { x, y, s, c } = o, h = s / 2;
  switch (o.type) {
    case "sun": for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.lineWidth = 6; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * h * 0.75, y + Math.sin(a) * h * 0.75); ctx.lineTo(x + Math.cos(a) * h * 1.25, y + Math.sin(a) * h * 1.25); ctx.stroke(); } circ(ctx, x, y, h * 0.72, c); circ(ctx, x - h * 0.25, y - 4, 4, INK); circ(ctx, x + h * 0.25, y - 4, 4, INK); break;
    case "moon": shape(ctx, c, () => { ctx.arc(x, y, h, Math.PI * 0.42, Math.PI * 1.58); ctx.quadraticCurveTo(x + h * 0.85, y, x + Math.cos(Math.PI * 0.42) * h, y + Math.sin(Math.PI * 0.42) * h); ctx.closePath(); }); break;
    case "cloud": shape(ctx, c, () => ctx.ellipse(x, y + h * 0.18, h * 1.18, h * 0.52, 0, 0, 7)); circ(ctx, x - h * 0.5, y - h * 0.12, h * 0.5, c); circ(ctx, x + h * 0.28, y - h * 0.34, h * 0.62, c); break;
    case "star": shape(ctx, c, () => starPath(ctx, x, y, h)); break;
    case "volcano": tri(ctx, x, y, s * 1.5, s * 1.15, c); shape(ctx, "#ff2e00", () => { ctx.moveTo(x - h * 0.35, y - h * 0.95); ctx.lineTo(x + h * 0.35, y - h * 0.95); ctx.lineTo(x + h * 0.12, y - h * 0.1); ctx.lineTo(x - h * 0.15, y - h * 0.35); ctx.closePath(); }); circ(ctx, x, y - h * 1.05, h * 0.28, "#ffe600"); break;
    case "mountain": tri(ctx, x, y, s * 1.4, s, c); tri(ctx, x, y - h * 0.62, s * 0.42, s * 0.36, "#ffffff"); break;
    case "pyramid": tri(ctx, x, y, s * 1.45, s * 1.05, c); shape(ctx, "rgba(0,0,0,.25)", () => { ctx.moveTo(x, y - h * 1.05); ctx.lineTo(x + h * 1.45, y + h * 1.05); ctx.lineTo(x, y + h * 1.05); ctx.closePath(); }); break;
    case "tent": tri(ctx, x, y, s * 1.3, s, c); tri(ctx, x, y + h * 0.35, s * 0.5, s * 0.62, INK); break;
    case "flag": rect(ctx, x - 3, y - h, 6, s, "#ffffff"); shape(ctx, c, () => { ctx.moveTo(x + 3, y - h); ctx.lineTo(x + h * 1.3, y - h * 0.55); ctx.lineTo(x + 3, y - h * 0.1); ctx.closePath(); }); break;
    case "rock": shape(ctx, c, () => { ctx.moveTo(x - h, y + h * 0.7); ctx.lineTo(x - h * 0.4, y - h * 0.7); ctx.lineTo(x + h * 0.5, y - h * 0.45); ctx.lineTo(x + h, y + h * 0.7); ctx.closePath(); }); break;
    case "balloon": circ(ctx, x, y - h * 0.25, h * 0.78, c); tri(ctx, x, y + h * 0.62, 14, 14, c); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x, y + h * 0.7); ctx.quadraticCurveTo(x + 10, y + h * 1.15, x - 4, y + h * 1.5); ctx.stroke(); break;
    case "crate": rect(ctx, x - h, y - h, s, s, c); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x - h, y - h); ctx.lineTo(x + h, y + h); ctx.moveTo(x + h, y - h); ctx.lineTo(x - h, y + h); ctx.stroke(); break;
    case "lamp": circ(ctx, x, y - h * 0.35, h * 0.62, c); rect(ctx, x - h * 0.32, y + h * 0.25, h * 0.64, h * 0.5, INK); rect(ctx, x - 3, y + h * 0.7, 6, h * 0.6, INK); break;
    case "pine": tri(ctx, x, y - h * 0.35, s * 0.9, s * 0.95, c); tri(ctx, x, y + h * 0.25, s * 1.1, s * 0.8, c); rect(ctx, x - 5, y + h * 0.65, 10, h * 0.55, "#7f4f24"); break;
    case "comet": circ(ctx, x + h * 0.35, y - h * 0.2, h * 0.42, c); shape(ctx, "#00e5ff", () => { ctx.moveTo(x + h * 0.1, y - h * 0.45); ctx.lineTo(x - h * 1.35, y + h * 0.55); ctx.lineTo(x + h * 0.25, y + h * 0.25); ctx.closePath(); }); break;
    case "crown": shape(ctx, c, () => { ctx.moveTo(x - h, y + h * 0.65); ctx.lineTo(x - h, y - h * 0.35); ctx.lineTo(x - h * 0.4, y + h * 0.05); ctx.lineTo(x, y - h * 0.8); ctx.lineTo(x + h * 0.4, y + h * 0.05); ctx.lineTo(x + h, y - h * 0.35); ctx.lineTo(x + h, y + h * 0.65); ctx.closePath(); }); break;
    case "robot": rect(ctx, x - h * 0.75, y - h * 0.15, s * 0.75, s * 0.85, c); rect(ctx, x - h * 0.62, y - h * 1.05, s * 0.62, s * 0.55, c); circ(ctx, x - h * 0.3, y - h * 0.78, 7, "#00e5ff"); circ(ctx, x + h * 0.3, y - h * 0.78, 7, "#00e5ff"); rect(ctx, x - h * 0.35, y + h * 0.05, h * 0.7, h * 0.42, "#ef476f"); rect(ctx, x - h * 1.15, y, h * 0.38, s * 0.55, c); rect(ctx, x + h * 0.78, y, h * 0.38, s * 0.55, c); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x, y - h * 1.05); ctx.lineTo(x, y - h * 1.35); ctx.stroke(); circ(ctx, x, y - h * 1.42, 8, "#ef476f"); break;
    case "gear": for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * Math.PI / 4); rect(ctx, -7, -h * 1.12, 14, h * 0.5, c); ctx.restore(); } circ(ctx, x, y, h * 0.82, c); circ(ctx, x, y, h * 0.34, "#ffffff"); break;
    case "key": circ(ctx, x - h * 0.45, y, h * 0.48, c); rect(ctx, x - h * 0.05, y - 5, s * 0.72, 10, c); rect(ctx, x + h * 0.55, y, 9, h * 0.55, c); rect(ctx, x + h * 0.9, y, 9, h * 0.4, c); break;
    case "barrel": rect(ctx, x - h * 0.72, y - h, s * 0.72, s, c); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x - h * 0.72, y - h * 0.35); ctx.lineTo(x + h * 0.72, y - h * 0.35); ctx.moveTo(x - h * 0.72, y + h * 0.35); ctx.lineTo(x + h * 0.72, y + h * 0.35); ctx.stroke(); break;
    case "bell": shape(ctx, c, () => { ctx.arc(x, y + h * 0.25, h * 0.82, Math.PI, 0); ctx.lineTo(x + h, y + h * 0.75); ctx.lineTo(x - h, y + h * 0.75); ctx.closePath(); }); circ(ctx, x, y + h * 0.92, h * 0.22, "#ef476f"); break;
    case "egg": shape(ctx, c, () => ctx.ellipse(x, y, h * 0.72, h, 0, 0, 7)); break;
    case "umbrella": shape(ctx, c, () => { ctx.arc(x, y + h * 0.15, h * 1.15, Math.PI, 0); ctx.closePath(); }); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x, y - h * 1.0); ctx.lineTo(x, y + h * 0.95); ctx.arc(x + 9, y + h * 0.95, 9, Math.PI, 0, true); ctx.stroke(); break;
    case "sub": shape(ctx, c, () => ctx.ellipse(x, y, h * 1.25, h * 0.62, 0, 0, 7)); rect(ctx, x - h * 0.3, y - h * 1.05, h * 0.62, h * 0.55, c); circ(ctx, x - h * 0.55, y, 11, "#caf0f8"); circ(ctx, x, y, 11, "#caf0f8"); circ(ctx, x + h * 0.55, y, 11, "#caf0f8"); tri(ctx, x + h * 1.35, y, h * 0.55, s * 0.72, "#ef476f"); break;
    case "whale": shape(ctx, c, () => ctx.ellipse(x, y, h * 1.25, h * 0.62, 0, 0, 7)); tri(ctx, x + h * 1.3, y - h * 0.3, h * 0.7, s * 0.6, c); circ(ctx, x - h * 0.75, y - 5, 6, INK); shape(ctx, "#ffffff", () => ctx.ellipse(x - h * 0.15, y + h * 0.32, h * 0.85, h * 0.3, 0, 0, 7)); break;
    case "turtle": shape(ctx, c, () => ctx.ellipse(x, y, h * 1.1, h * 0.72, 0, 0, 7)); circ(ctx, x + h * 1.15, y - 4, h * 0.34, "#95d5b2"); circ(ctx, x, y - 4, h * 0.42, "#2d6a4f"); break;
    case "fish": shape(ctx, c, () => { ctx.moveTo(x + h * 0.75, y); ctx.lineTo(x + h * 1.55, y - h * 0.72); ctx.lineTo(x + h * 1.55, y + h * 0.72); ctx.closePath(); }); shape(ctx, c, () => ctx.ellipse(x, y, h * 1.05, h * 0.58, 0, 0, 7)); circ(ctx, x - h * 0.55, y - 5, 6, INK); break;
    case "bubble": ctx.globalAlpha = 0.75; circ(ctx, x, y, h, c); ctx.globalAlpha = 1; circ(ctx, x - h * 0.3, y - h * 0.3, h * 0.2, "#ffffff"); break;
    case "seaweed": ctx.lineWidth = 11; ctx.strokeStyle = c; for (const dx of [-14, 0, 14]) { ctx.beginPath(); ctx.moveTo(x + dx, y + h); ctx.quadraticCurveTo(x + dx - 16, y, x + dx + 8, y - h); ctx.stroke(); } break;
    case "anchor": ctx.lineWidth = 8; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(x, y - h * 0.65); ctx.lineTo(x, y + h * 0.8); ctx.moveTo(x - h * 0.7, y - h * 0.25); ctx.lineTo(x + h * 0.7, y - h * 0.25); ctx.arc(x, y + h * 0.15, h * 0.78, 0.25, Math.PI - 0.25); ctx.stroke(); circ(ctx, x, y - h * 0.85, h * 0.26, c); break;
    case "rocket": shape(ctx, c, () => { ctx.moveTo(x, y - h * 1.25); ctx.quadraticCurveTo(x + h * 0.72, y - h * 0.3, x + h * 0.55, y + h * 0.7); ctx.lineTo(x - h * 0.55, y + h * 0.7); ctx.quadraticCurveTo(x - h * 0.72, y - h * 0.3, x, y - h * 1.25); }); circ(ctx, x, y - h * 0.35, h * 0.3, "#00e5ff"); tri(ctx, x - h * 0.72, y + h * 0.72, h * 0.62, s * 0.55, "#ef476f"); tri(ctx, x + h * 0.72, y + h * 0.72, h * 0.62, s * 0.55, "#ef476f"); tri(ctx, x, y + h * 1.18, h * 0.55, s * 0.55, "#ff7a1a"); break;
    case "planet": circ(ctx, x, y, h * 0.78, c); ctx.lineWidth = 9; ctx.strokeStyle = "#ffe600"; ctx.beginPath(); ctx.ellipse(x, y + 4, h * 1.35, h * 0.36, -0.28, 0, 7); ctx.stroke(); break;
    case "cheese": shape(ctx, c, () => { ctx.moveTo(x - h * 1.15, y + h * 0.7); ctx.lineTo(x + h * 1.15, y + h * 0.7); ctx.lineTo(x + h * 1.15, y - h * 0.65); ctx.closePath(); }); circ(ctx, x + h * 0.45, y + h * 0.2, h * 0.2, "#e09f00"); circ(ctx, x - h * 0.25, y + h * 0.42, h * 0.15, "#e09f00"); break;
    case "crystal": shape(ctx, c, () => { ctx.moveTo(x, y - h * 1.15); ctx.lineTo(x + h * 0.62, y); ctx.lineTo(x + h * 0.35, y + h); ctx.lineTo(x - h * 0.35, y + h); ctx.lineTo(x - h * 0.62, y); ctx.closePath(); }); break;
    case "satellite": rect(ctx, x - h * 0.38, y - h * 0.38, h * 0.76, h * 0.76, c); rect(ctx, x - h * 1.45, y - h * 0.3, h * 0.95, h * 0.6, "#4361ee"); rect(ctx, x + h * 0.5, y - h * 0.3, h * 0.95, h * 0.6, "#4361ee"); circ(ctx, x, y, 7, "#ef476f"); break;
    case "ship": shape(ctx, c, () => { ctx.moveTo(x - h * 1.45, y + h * 0.25); ctx.lineTo(x + h * 1.45, y + h * 0.25); ctx.lineTo(x + h * 1.05, y + h * 0.95); ctx.lineTo(x - h * 1.05, y + h * 0.95); ctx.closePath(); }); rect(ctx, x - h * 0.85, y - h * 0.45, s * 0.85, h * 0.72, "#ffffff"); rect(ctx, x + h * 0.35, y - h * 1.15, h * 0.42, h * 0.85, INK); circ(ctx, x - h * 0.5, y - h * 0.08, 8, "#00e5ff"); circ(ctx, x, y - h * 0.08, 8, "#00e5ff"); circ(ctx, x + h * 0.5, y - h * 0.08, 8, "#00e5ff"); break;
    case "iceberg": shape(ctx, c, () => { ctx.moveTo(x - h * 1.2, y + h * 0.8); ctx.lineTo(x - h * 0.45, y - h * 0.75); ctx.lineTo(x + h * 0.25, y - h * 0.35); ctx.lineTo(x + h * 0.75, y - h * 0.95); ctx.lineTo(x + h * 1.2, y + h * 0.8); ctx.closePath(); }); break;
    case "penguin": shape(ctx, c, () => ctx.ellipse(x, y, h * 0.68, h, 0, 0, 7)); shape(ctx, "#ffffff", () => ctx.ellipse(x, y + h * 0.25, h * 0.42, h * 0.62, 0, 0, 7)); circ(ctx, x - 7, y - h * 0.55, 4, "#ffffff"); circ(ctx, x + 7, y - h * 0.55, 4, "#ffffff"); tri(ctx, x, y - h * 0.32, 14, 10, "#ff7a1a"); break;
    case "snowman": circ(ctx, x, y + h * 0.45, h * 0.72, c); circ(ctx, x, y - h * 0.55, h * 0.48, c); rect(ctx, x - h * 0.45, y - h * 1.28, h * 0.9, h * 0.5, "#ef233c"); circ(ctx, x - 6, y - h * 0.62, 4, INK); circ(ctx, x + 6, y - h * 0.62, 4, INK); break;
    case "cactus": rect(ctx, x - h * 0.3, y - h, h * 0.6, s, c); rect(ctx, x - h * 0.95, y - h * 0.45, h * 0.42, h * 0.85, c); rect(ctx, x + h * 0.53, y - h * 0.65, h * 0.42, h * 0.85, c); circ(ctx, x, y - h * 1.05, 8, "#ff2e88"); break;
    case "camel": shape(ctx, c, () => ctx.ellipse(x, y, h * 1.15, h * 0.62, 0, 0, 7)); circ(ctx, x - h * 0.35, y - h * 0.62, h * 0.42, c); circ(ctx, x + h * 0.4, y - h * 0.62, h * 0.42, c); rect(ctx, x + h * 0.85, y - h * 1.05, h * 0.34, s * 0.72, c); circ(ctx, x + h * 1.22, y - h * 1.05, h * 0.3, c); rect(ctx, x - h * 0.75, y + h * 0.45, 10, h * 0.8, c); rect(ctx, x + h * 0.6, y + h * 0.45, 10, h * 0.8, c); break;
    case "tower": shape(ctx, c, () => { ctx.moveTo(x - h * 0.55, y + h * 1.15); ctx.lineTo(x - h * 0.16, y - h * 1.15); ctx.lineTo(x + h * 0.16, y - h * 1.15); ctx.lineTo(x + h * 0.55, y + h * 1.15); ctx.closePath(); }); circ(ctx, x, y - h * 1.28, h * 0.3, "#00e5ff"); ctx.lineWidth = 4; ctx.strokeStyle = "#00e5ff"; ctx.beginPath(); ctx.arc(x, y - h * 1.28, h * 0.62, -2.4, -0.7); ctx.stroke(); break;
    case "book": rect(ctx, x - h * 0.72, y - h, s * 0.72, s, c); rect(ctx, x - h * 0.72, y - h, h * 0.28, s, "rgba(0,0,0,.35)"); rect(ctx, x - h * 0.2, y - h * 0.55, h * 0.72, 9, "#ffffff"); rect(ctx, x - h * 0.2, y - h * 0.1, h * 0.72, 9, "#ffffff"); shape(ctx, "#ffffff", () => starPath(ctx, x + h * 0.15, y + h * 0.48, h * 0.3)); break;
    case "ghost": shape(ctx, c, () => { ctx.arc(x, y - h * 0.2, h * 0.82, Math.PI, 0); ctx.lineTo(x + h * 0.82, y + h); ctx.lineTo(x + h * 0.4, y + h * 0.68); ctx.lineTo(x, y + h); ctx.lineTo(x - h * 0.4, y + h * 0.68); ctx.lineTo(x - h * 0.82, y + h); ctx.closePath(); }); circ(ctx, x - h * 0.3, y - h * 0.35, 7, INK); circ(ctx, x + h * 0.3, y - h * 0.35, 7, INK); shape(ctx, INK, () => ctx.ellipse(x, y + h * 0.08, 9, 13, 0, 0, 7)); break;
    case "candle": rect(ctx, x - h * 0.42, y - h * 0.25, h * 0.84, s * 0.78, "#ffffff"); shape(ctx, c, () => ctx.ellipse(x, y - h * 0.68, h * 0.3, h * 0.52, 0, 0, 7)); circ(ctx, x, y - h * 0.62, h * 0.14, "#ffe600"); break;
    default: circ(ctx, x, y, h, c);
  }
}
export function paintFoundRing(ctx, x, y, r, pulse) {
  ctx.lineWidth = 7; ctx.strokeStyle = "#00ff88"; ctx.beginPath(); ctx.arc(x, y, r + pulse, 0, 7); ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r + 7 + pulse, 0, 7); ctx.stroke();
  shape(ctx, "#00c853", () => starPath(ctx, x + r * 0.72, y - r * 0.72, 13));
}
export function paintHintRing(ctx, x, y, r, t) {
  const p = 6 + Math.sin(t / 160) * 6;
  ctx.lineWidth = 6; ctx.setLineDash([12, 8]); ctx.strokeStyle = "#ffe600";
  ctx.beginPath(); ctx.arc(x, y, r + p, 0, 7); ctx.stroke(); ctx.setLineDash([]);
}
