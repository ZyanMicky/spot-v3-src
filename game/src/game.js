// game.js — RISO RIDDLE loop: click either panel, streaks, hints, zoom, stars.
import { SCENES, rightPanelObjects } from "./scenes.js";
import { paintScene, paintFoundRing, paintHintRing } from "./paint.js";
import { sfx } from "./audio.js";
const $ = (id) => document.getElementById(id);
const W = 560, H = 400;
const state = { scene: 0, diff: "normal", found: new Set(), spots: [], rightObjs: [],
  score: 0, streak: 0, bestStreak: 0, wrong: 0, hints: 3, hintSpot: null, hintUntil: 0,
  startAt: Date.now(), penaltySec: 0, finished: false, sound: true, zoom: false,
  cross: { x: 280, y: 200, on: false }, doneScenes: new Set(), lastFoundAt: 0 };
const totalDiffs = () => state.diff === "easy" ? 5 : 7;
const hitRadius = (s) => s.r * (state.diff === "hard" ? 0.82 : 1.08);
function loadScene(idx, keepScore = true) {
  state.scene = idx; state.found = new Set(); state.hints = 3; state.hintSpot = null;
  state.wrong = 0; state.streak = 0; state.penaltySec = 0; state.finished = false;
  state.startAt = Date.now(); if (!keepScore) state.score = 0;
  const built = rightPanelObjects(SCENES[idx]);
  state.rightObjs = built.objs; state.spots = built.spots.slice(0, totalDiffs());
  $("winCard").hidden = true; buildSceneList(); syncHud();
}
function buildSceneList() {
  const nav = $("sceneList"); nav.innerHTML = "";
  SCENES.forEach((s, i) => { const b = document.createElement("button");
    b.textContent = s.name + (state.doneScenes.has(i) ? " ✓" : "");
    b.className = i === state.scene ? "on" : state.doneScenes.has(i) ? "done" : "";
    b.onclick = () => { play("click"); loadScene(i); }; nav.appendChild(b); });
}
function play(name, arg) { if (state.sound) sfx[name](arg); }
function elapsedSec() { return (Date.now() - state.startAt) / 1000 + state.penaltySec; }
function timeText() {
  let sec = state.diff === "hard" ? Math.max(0, 90 - elapsedSec()) : elapsedSec();
  if (state.diff === "hard" && sec <= 0 && !state.finished) { state.finished = true; showToast("TIME UP! TRY AGAIN"); }
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return (state.diff === "hard" ? "LEFT " : "TIME ") + m + ":" + String(s).padStart(2, "0");
}
function syncHud() {
  const total = totalDiffs(), left = total - state.found.size;
  $("foundPill").textContent = `FOUND ${state.found.size}/${total}`;
  $("leftPill").textContent = `LEFT ${left}`;
  $("scenePill").textContent = `SCENE ${state.scene + 1}/7 ${SCENES[state.scene].name.replace(/^\d+ /, "")}`;
  $("timerPill").textContent = timeText();
  $("scorePill").textContent = `SCORE ${state.score}`;
  $("streakPill").textContent = `STREAK x${state.streak}`;
  $("hintBtn").textContent = `HINT (${state.hints})`;
  $("zoomBtn").textContent = `ZOOM LENS: ${state.zoom ? "ON" : "OFF"}`;
  $("soundBtn").textContent = state.sound ? "SOUND ON" : "SOUND OFF";
}
let toastTimer = 0;
function showToast(msg) { const t = $("toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 1600); }
function checkClick(x, y) {
  if (state.finished) return "finished";
  for (let i = 0; i < state.spots.length; i++) {
    if (state.found.has(i)) continue;
    const s = state.spots[i];
    if (Math.hypot(x - s.x, y - s.y) <= hitRadius(s)) {
      state.found.add(i); state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.score += 100 + state.streak * 25; state.lastFoundAt = Date.now();
      if (state.hintSpot === i) state.hintSpot = null;
      play("found", state.streak); showToast(`FOUND! ${s.label}  +${100 + state.streak * 25}`);
      syncHud(); if (state.found.size === totalDiffs()) winScene();
      return "found";
    }
  }
  state.wrong++; state.streak = 0; state.penaltySec += 5; state.score = Math.max(0, state.score - 30);
  play("wrong"); showToast("MISS! −5s · −30"); syncHud(); return "wrong";
}
function winScene() {
  state.finished = true; state.doneScenes.add(state.scene);
  const sec = Math.round(elapsedSec());
  const stars = state.wrong === 0 && sec < 75 ? 3 : state.wrong <= 3 ? 2 : 1;
  state.score += stars * 150; play("win");
  $("winTitle").textContent = "★".repeat(stars) + "☆".repeat(3 - stars) + " SCENE CLEAR!";
  $("winStats").textContent = `${SCENES[state.scene].name} · ${totalDiffs()}/${totalDiffs()} found · ${sec}s · best streak x${state.bestStreak} · score ${state.score}`;
  $("nextBtn").textContent = state.scene >= 6 ? "PLAY AGAIN ▶" : "NEXT SCENE ▶";
  $("winCard").hidden = false; buildSceneList(); syncHud();
}
function useHint() {
  if (state.hints <= 0 || state.finished) { showToast("NO HINTS LEFT"); return false; }
  const open = state.spots.map((s, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return false;
  state.hintSpot = open[0]; state.hints--; state.hintUntil = Date.now() + 4200;
  state.score = Math.max(0, state.score - 50); play("hint"); syncHud(); return true;
}
function drawPanel(cv, objs, now) {
  const ctx = cv.getContext("2d");
  paintScene(ctx, SCENES[state.scene], objs, W, H);
  state.found.forEach((i) => { const s = state.spots[i];
    const pulse = Math.max(0, 10 - (now - state.lastFoundAt) / 60);
    paintFoundRing(ctx, s.x, s.y, Math.max(26, s.r * 0.66), pulse); });
  if (state.hintSpot !== null && now < state.hintUntil) {
    const s = state.spots[state.hintSpot]; paintHintRing(ctx, s.x, s.y, s.r * 0.9, now); }
  if (state.cross.on) { ctx.lineWidth = 3; ctx.strokeStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(state.cross.x, state.cross.y, 22, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(state.cross.x - 30, state.cross.y); ctx.lineTo(state.cross.x + 30, state.cross.y);
    ctx.moveTo(state.cross.x, state.cross.y - 30); ctx.lineTo(state.cross.x, state.cross.y + 30); ctx.stroke(); }
}
function frame(now) {
  drawPanel($("leftCv"), SCENES[state.scene].objs, now);
  drawPanel($("rightCv"), state.rightObjs, now);
  if (!state.finished && Math.floor(now / 500) !== frame.last) { frame.last = Math.floor(now / 500); syncHud(); }
  requestAnimationFrame(frame);
}
function panelPos(ev, cv) { const r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height }; }
for (const id of ["leftCv", "rightCv"]) {
  const cv = $(id);
  cv.addEventListener("click", (ev) => { const p = panelPos(ev, cv); checkClick(p.x, p.y); });
  cv.addEventListener("mousemove", (ev) => { if (!state.zoom) return;
    const p = panelPos(ev, cv), lens = $("lens"), stage = $("stage").getBoundingClientRect();
    lens.hidden = false; lens.style.left = (ev.clientX - stage.left - 85) + "px";
    lens.style.top = (ev.clientY - stage.top - 85) + "px";
    lens.style.backgroundImage = `url(${cv.toDataURL()})`;
    lens.style.backgroundSize = `${W * 2}px ${H * 2}px`;
    lens.style.backgroundPosition = `${85 - p.x * 2}px ${85 - p.y * 2}px`; });
  cv.addEventListener("mouseleave", () => { $("lens").hidden = true; });
}
$("hintBtn").onclick = useHint;
$("zoomBtn").onclick = () => { state.zoom = !state.zoom; if (!state.zoom) $("lens").hidden = true; play("click"); syncHud(); };
$("soundBtn").onclick = () => { state.sound = !state.sound; syncHud(); };
$("nextBtn").onclick = () => loadScene((state.scene + 1) % 7);
$("againBtn").onclick = () => loadScene(state.scene);
document.querySelectorAll("#diffpick button").forEach((b) => b.onclick = () => {
  document.querySelectorAll("#diffpick button").forEach((x) => x.classList.remove("on"));
  b.classList.add("on"); state.diff = b.dataset.diff; loadScene(state.scene, false); });
window.addEventListener("keydown", (ev) => {
  const step = ev.shiftKey ? 28 : 12;
  if (ev.key.startsWith("Arrow")) { state.cross.on = true; ev.preventDefault();
    if (ev.key === "ArrowLeft") state.cross.x = Math.max(0, state.cross.x - step);
    if (ev.key === "ArrowRight") state.cross.x = Math.min(W, state.cross.x + step);
    if (ev.key === "ArrowUp") state.cross.y = Math.max(0, state.cross.y - step);
    if (ev.key === "ArrowDown") state.cross.y = Math.min(H, state.cross.y + step); }
  if (ev.key === "Enter") { state.cross.on = true; checkClick(state.cross.x, state.cross.y); }
  if (ev.key === "h" || ev.key === "H") useHint();
  if (ev.key === "z" || ev.key === "Z") $("zoomBtn").click();
});
// Screenshot staging: ?shot=1..4 presets a real mid-game state (same code paths).
function stageShot(n) {
  const presets = [ { scene: 0, found: 3, hint: true, score: 475, streak: 3 },
    { scene: 2, found: 4, hint: false, score: 900, streak: 4 },
    { scene: 4, found: 2, hint: true, score: 1350, streak: 2 },
    { scene: 6, found: 7, hint: false, score: 2100, streak: 7 } ];
  const p = presets[n - 1]; if (!p) return;
  loadScene(p.scene, false); state.score = p.score; state.streak = p.streak; state.bestStreak = p.streak;
  state.startAt = Date.now() - 47000;
  for (let i = 0; i < p.found; i++) state.found.add(i);
  if (p.hint) { state.hintSpot = p.found; state.hintUntil = Date.now() + 60000; state.hints = 2; }
  if (p.found >= 7) { state.finished = false; winScene(); }
  syncHud();
}
const shot = new URLSearchParams(location.search).get("shot");
loadScene(0, false);
if (shot) stageShot(Number(shot));
window.__riso = { state, checkClick, useHint, loadScene, SCENES };
requestAnimationFrame(frame);
