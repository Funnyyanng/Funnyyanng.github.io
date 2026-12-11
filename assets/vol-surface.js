(() => {
  "use strict";

  const canvas = document.getElementById("volSurfaceCanvas");
  const readout = document.getElementById("surfaceReadout");
  if (!canvas || !readout) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const root = document.documentElement;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palettes = {
    light: { ink: "#141518", muted: "#6e7482", accent: "#b83b2a", grid: 0.43 },
    dark: { ink: "#efece4", muted: "#a3abbb", accent: "#e05a47", grid: 0.48 }
  };
  const regimes = {
    normal: {
      shortVol: 0.1924, longVol: 0.2254, decay: 2,
      rho: -0.24, shortRho: -0.10, slope: 0.20, shortSlope: 0.10, smileWidth: 0.16
    },
    skew: {
      shortVol: 0.205, longVol: 0.230, decay: 2,
      rho: -0.62, shortRho: -0.14, slope: 0.25, shortSlope: 0.13, smileWidth: 0.18
    },
    stress: {
      shortVol: 0.385, longVol: 0.238, decay: 2.9,
      rho: -0.45, shortRho: -0.12, slope: 0.31, shortSlope: 0.16, smileWidth: 0.18
    }
  };
  const parameterNames = Object.keys(regimes.normal);
  const buttons = [...document.querySelectorAll(".regime-btn[data-regime]")]
    .filter(button => Object.hasOwn(regimes, button.dataset.regime));
  const transitionDuration = 580;
  const view = { width: 400, height: 250 };
  const strikeMin = 0.72;
  const strikeMax = 1.28;
  const maturityMin = 0.10;
  const maturityMax = 1.50;
  const strikeSteps = 36;
  const maturitySteps = 30;
  const floor = -0.22;
  const minVol = 0.14;
  const volScale = 4.8;
  const atm = { strike: 1, maturity: 0.50 };
  const nodes = [
    { strike: 0.86, maturity: 0.38 },
    { strike: 1.14, maturity: 0.80 },
    { strike: 0.98, maturity: 1.25 }
  ];

  const mesh = Array.from({ length: maturitySteps + 1 }, (_, row) =>
    Array.from({ length: strikeSteps + 1 }, (_, col) => ({
      strike: strikeMin + (strikeMax - strikeMin) * col / strikeSteps,
      maturity: maturityMin + (maturityMax - maturityMin) * row / maturitySteps
    }))
  );
  const curves = mesh.filter((_, row) => row % 3 === 0);
  for (let col = 0; col <= strikeSteps; col += 3) {
    curves.push(mesh.map(row => row[col]));
  }

  let width = 0;
  let height = 0;
  let frame = 0;
  let lastTime;
  let tiltX = 0;
  let tiltY = 0;
  let pointer = null;
  let inView = true;
  let lastReadout = "";
  let selectedPoint = atm;
  let activeButton = buttons.find(button => button.classList.contains("active")) ?? buttons[0];
  let targetParameters = regimes[activeButton?.dataset.regime] ?? regimes.normal;
  let parameters = targetParameters;
  let transition;

  function updateButtons() {
    for (const button of buttons) {
      const active = button === activeButton;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    }
  }

  function selectRegime(button) {
    if (button === activeButton) return;
    activeButton = button;
    targetParameters = regimes[button.dataset.regime];
    transition = motion.matches ? null : { from: parameters, start: performance.now() };
    if (!transition) parameters = targetParameters;
    updateButtons();
    updateReadout();
    requestDraw();
  }

  function interpolateRegime(now) {
    if (!transition) return;
    const progress = Math.max(0, (now - transition.start) / transitionDuration);
    if (motion.matches || progress >= 1) {
      parameters = targetParameters;
      transition = null;
      return;
    }

    const eased = progress * progress * (3 - 2 * progress);
    parameters = {};
    for (const name of parameterNames) {
      const from = transition.from[name];
      parameters[name] = from + (targetParameters[name] - from) * eased;
    }
  }

  function volatility(strike, maturity) {
    // Raw SVI expressed as total variance divided by maturity, anchored at ATM.
    const k = Math.log(strike);
    const shortEnd = Math.exp(-1.7 * maturity);
    const { shortVol, longVol, decay } = parameters;
    const atmVol = longVol + (shortVol - longVol) * Math.exp(-decay * maturity);
    const rho = parameters.rho + parameters.shortRho * shortEnd;
    const slope = parameters.slope + parameters.shortSlope * shortEnd;
    const smileWidth = parameters.smileWidth + 0.04 * maturity;
    const varianceRate = atmVol ** 2
      + slope * (rho * k + Math.hypot(k, smileWidth) - smileWidth);
    return Math.sqrt(varianceRate);
  }

  function updateReadout() {
    const { strike, maturity } = selectedPoint;
    const vol = volatility(strike, maturity);
    const regime = activeButton ? `${activeButton.textContent.trim()} · ` : "";
    const label = `${regime}σ(K=${strike.toFixed(2)}, T=${maturity.toFixed(2)}) = ${(vol * 100).toFixed(1)}%`;
    if (label !== lastReadout) {
      readout.textContent = label;
      lastReadout = label;
    }
  }

  function project(point, elevation, camera) {
    const x = 2.64 * ((point.strike - strikeMin) / (strikeMax - strikeMin) - 0.5);
    const z = 1.88 * ((point.maturity - maturityMin) / (maturityMax - maturityMin) - 0.5);
    const rotatedX = x * camera.cosYaw - z * camera.sinYaw;
    const depth = x * camera.sinYaw + z * camera.cosYaw;
    const scale = 86 * 7 / (7 + depth);

    point.x = 199 + scale * rotatedX;
    point.y = 129 - scale * (elevation * camera.cosPitch + depth * camera.sinPitch);
    point.depth = depth;
    return point;
  }

  function projectSurface(point, camera) {
    const vol = volatility(point.strike, point.maturity);
    return project(point, floor + (vol - minVol) * volScale, camera);
  }

  function stroke(points, color, opacity, lineWidth, start = 0, end = points.length - 1) {
    ctx.beginPath();
    ctx.moveTo(points[start].x, points[start].y);
    for (let i = start + 1; i <= end; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.strokeStyle = color;
    ctx.globalAlpha = opacity;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function drawAxes(camera, palette) {
    const base = (strike, maturity) => project({ strike, maturity }, floor, camera);
    const nearLeft = base(strikeMin, maturityMin);
    const nearRight = base(strikeMax, maturityMin);
    const farLeft = base(strikeMin, maturityMax);
    const farRight = base(strikeMax, maturityMax);
    stroke([nearLeft, farLeft, farRight], palette.ink, 0.14, 0.65);
    stroke([nearLeft, nearRight, farRight], palette.ink, 0.34, 0.75);

    ctx.font = "10px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillStyle = palette.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    for (const strike of [strikeMin, 1, strikeMax]) {
      const tick = base(strike, maturityMin);
      const end = { x: tick.x, y: tick.y + 4 };
      stroke([tick, end], palette.ink, 0.32, 0.65);
      ctx.globalAlpha = 1;
      ctx.fillText(strike.toFixed(2), end.x, end.y + 4);
    }
    const strikeLabel = base(0.87, maturityMin);
    ctx.fillText("K", strikeLabel.x, strikeLabel.y + 11);

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    for (const maturity of [0.50, 1, maturityMax]) {
      const tick = base(strikeMax, maturity);
      const end = { x: tick.x + 4, y: tick.y };
      stroke([tick, end], palette.ink, 0.32, 0.65);
      ctx.globalAlpha = 1;
      ctx.fillText(maturity.toFixed(2), end.x + 4, end.y);
    }
    ctx.fillText("T (yr)", farRight.x + 8, farRight.y - 17);
  }

  function drawMesh(palette) {
    for (const curve of curves) {
      const stride = (curve.length - 1) / 3;
      for (let start = 0; start < curve.length - 1; start += stride) {
        const end = start + stride;
        const depth = (curve[start].depth + curve[end].depth) / 2;
        const fade = 1 - 0.43 * (depth + 1.6) / 3.2;
        stroke(curve, palette.ink, palette.grid * fade, 0.72, start, end);
      }
    }
  }

  function dot(point, radius, color, opacity) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = opacity;
    ctx.fill();
  }

  function selectPoint(camera, scale, left, top) {
    if (!pointer) return projectSurface(atm, camera);

    const x = (pointer.x - left) / scale;
    const y = (pointer.y - top) / scale;
    let nearest = atm;
    let distance = Infinity;
    for (const row of mesh) {
      for (const point of row) {
        const squared = (point.x - x) ** 2 + (point.y - y) ** 2;
        if (squared < distance) {
          distance = squared;
          nearest = point;
        }
      }
    }
    return nearest;
  }

  function draw(now) {
    frame = 0;
    if (!inView || document.hidden || !width || !height) return;

    const elapsed = Math.min(40, now - (lastTime ?? now - 16));
    lastTime = now;
    interpolateRegime(now);
    const tiltTargetX = pointer && !motion.matches ? 2 * pointer.x / width - 1 : 0;
    const tiltTargetY = pointer && !motion.matches ? 2 * pointer.y / height - 1 : 0;
    const ease = 1 - Math.exp(-elapsed / 155);
    tiltX += (tiltTargetX - tiltX) * ease;
    tiltY += (tiltTargetY - tiltY) * ease;
    if (motion.matches || Math.abs(tiltX - tiltTargetX) + Math.abs(tiltY - tiltTargetY) < 0.002) {
      tiltX = tiltTargetX;
      tiltY = tiltTargetY;
    }

    const dpr = window.devicePixelRatio || 1;
    const pixelWidth = Math.max(1, Math.round(width * dpr));
    const pixelHeight = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const scale = Math.min(width / view.width, height / view.height);
    const left = (width - view.width * scale) / 2;
    const top = (height - view.height * scale) / 2;
    const yaw = 0.65 + 0.055 * tiltX;
    const pitch = 0.43 + 0.045 * tiltY;
    const camera = {
      cosYaw: Math.cos(yaw), sinYaw: Math.sin(yaw),
      cosPitch: Math.cos(pitch), sinPitch: Math.sin(pitch)
    };
    const palette = palettes[root.getAttribute("data-theme") === "dark" ? "dark" : "light"];

    ctx.save();
    ctx.translate(left, top);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.rect(0, 0, view.width, view.height);
    ctx.clip();
    ctx.lineJoin = "round";
    drawAxes(camera, palette);
    for (const row of mesh) {
      for (const point of row) projectSurface(point, camera);
    }
    drawMesh(palette);
    for (const node of nodes) dot(projectSurface(node, camera), 1.85, palette.accent, 0.75);

    const selected = selectPoint(camera, scale, left, top);
    selectedPoint = selected;
    const foot = project({ strike: selected.strike, maturity: selected.maturity }, floor, camera);
    ctx.setLineDash([2, 3]);
    stroke([foot, selected], palette.accent, 0.45, 0.75);
    ctx.setLineDash([]);
    dot(selected, 5.2, palette.accent, 0.15);
    dot(selected, 2.7, palette.accent, 1);
    ctx.restore();

    updateReadout();
    if (transition || tiltX !== tiltTargetX || tiltY !== tiltTargetY) requestDraw();
  }

  function requestDraw() {
    if (!frame && inView && !document.hidden && width && height) {
      frame = requestAnimationFrame(draw);
    }
  }

  function syncVisibility() {
    if (!inView || document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = undefined;
      pointer = null;
    } else {
      requestDraw();
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    pointer = null;
    requestDraw();
  }

  function watchPixelRatio() {
    const resolution = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    resolution.addEventListener("change", () => {
      resize();
      watchPixelRatio();
    }, { once: true });
  }

  for (const button of buttons) button.addEventListener("click", () => selectRegime(button));
  updateButtons();
  updateReadout();

  canvas.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const rect = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    requestDraw();
  }, { passive: true });
  canvas.addEventListener("pointerleave", () => {
    pointer = null;
    requestDraw();
  });

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncVisibility();
    }).observe(canvas);
  }
  new MutationObserver(() => {
    updateReadout();
    requestDraw();
  }).observe(root, {
    attributes: true, attributeFilter: ["data-theme", "lang"]
  });
  document.addEventListener("visibilitychange", syncVisibility);
  motion.addEventListener("change", () => {
    lastTime = undefined;
    requestDraw();
  });
  window.addEventListener("resize", resize);
  watchPixelRatio();
  resize();
})();
