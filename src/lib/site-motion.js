// Runs directly in the page head. No dependencies on the application bundle.
(() => {
  const root = document.documentElement;
  const key = "birmal-motion";
  const quietTouch = matchMedia("(pointer: coarse) and (hover: none) and (prefers-reduced-motion: reduce)");
  let choice;
  try {
    choice = localStorage.getItem(key);
    if (!choice && localStorage.getItem("birmal-full-motion") === "yes") choice = "full";
  } catch {
    // Storage is optional. Keep the preference for this page.
  }
  root.dataset.motion = choice || (quietTouch.matches ? "off" : "full");

  let active = [];
  let frame = 0;
  let pointer;

  function clear(stage) {
    delete stage.dataset.tracking;
    stage.style.removeProperty("--mx");
    stage.style.removeProperty("--my");
    stage.style.removeProperty("--scene");
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    active.forEach(clear);
    active = [];
    pointer = null;
  }

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-motion-toggle]")) return;
    reset();
    choice = root.dataset.motion === "full" ? "off" : "full";
    root.dataset.motion = choice;
    try {
      localStorage.setItem(key, choice);
    } catch {
      // Still works until navigation when storage is disabled.
    }
  });

  function clamp(value) {
    return Math.max(-1, Math.min(1, value));
  }

  function paint() {
    frame = 0;
    const { target, clientX, clientY } = pointer;
    pointer = null;
    const next = [];
    // Read all bounds before updating styles. A button may sit inside the hero.
    let stage = target.isConnected && target.closest(".pointer-stage");
    while (stage) {
      const bottle = stage.classList.contains("pine-hero") && stage.querySelector(".hero-pack");
      const rect = (bottle || stage).getBoundingClientRect();
      if (rect.width && rect.height) {
        const x = clamp((clientX - rect.left - rect.width / 2) / (rect.width * (bottle ? 1.1 : 0.5)));
        const y = clamp(2 * (clientY - rect.top) / rect.height - 1);
        next.push({ stage, x, y });
      }
      stage = stage.parentElement?.closest(".pointer-stage");
    }

    for (const old of active) {
      if (!next.some((item) => item.stage === old)) clear(old);
    }
    active = next.map(({ stage, x, y }) => {
      if (!stage.hasAttribute("data-tracking")) stage.dataset.tracking = "";
      stage.style.setProperty("--mx", x.toFixed(3));
      stage.style.setProperty("--my", y.toFixed(3));
      if (stage.classList.contains("film-still")) {
        stage.style.setProperty("--scene", String(Math.min(4, Math.floor((x + 1) * 2.5))));
      }
      return stage;
    });
  }

  function track(event) {
    if (event.pointerType === "touch") {
      if (active.length || frame) reset();
      return;
    }
    // Real mouse movement also identifies hybrid PCs reporting touch-only hardware.
    if (!choice && root.dataset.motion === "off") root.dataset.motion = "full";
    if (root.dataset.motion !== "full") return;
    pointer = event;
    if (!frame) frame = requestAnimationFrame(paint);
  }

  const input = window.PointerEvent ? "pointer" : "mouse";
  document.addEventListener(input + "move", track, { passive: true });
  document.addEventListener(input + "over", track, { passive: true });
  document.addEventListener(input + "out", (event) => {
    if (!event.relatedTarget) reset();
  });
  document.addEventListener("pointercancel", reset);
  window.addEventListener("blur", reset);
  window.addEventListener("pagehide", reset);
})();
