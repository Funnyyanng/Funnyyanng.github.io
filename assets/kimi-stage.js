(() => {
  "use strict";

  const stage = document.getElementById("kimiStage");
  if (!stage) return;

  const bayer = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5
  ];
  const turn = Math.PI * 2;
  const isWhite = (value, x, y) => value * 16 > bayer[(y & 3) * 4 + (x & 3)] + 0.5;
  const mix = (a, b, weight) => a + (b - a) * weight;

  function randomSequence(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function drawCardArt(canvas) {
    canvas.width = 96;
    canvas.height = 60;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const gray = tone => `rgb(${tone}, ${tone}, ${tone})`;
    function rect(x, y, width, height, tone) {
      ctx.fillStyle = gray(tone);
      ctx.fillRect(x, y, width, height);
    }
    function path(points) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const point of points.slice(1)) ctx.lineTo(...point);
    }
    function line(points, tone, width = 1) {
      path(points);
      ctx.strokeStyle = gray(tone);
      ctx.lineWidth = width;
      ctx.stroke();
    }
    function polygon(points, tone) {
      path(points);
      ctx.fillStyle = gray(tone);
      ctx.fill();
    }
    function node(x, y, size, tone) {
      polygon([[x, y - size], [x + size, y], [x, y + size], [x - size, y]], tone);
    }

    rect(0, 0, 96, 60, 0);
    for (let y = 5; y < 60; y += 6) {
      for (let x = 5; x < 96; x += 6) rect(x, y, 1, 1, 100);
    }

    const art = {
      catl() {
        for (let row = 2; row >= 0; row--) {
          for (let col = 0; col < 6; col++) {
            const x = 8 + col * 12 + (2 - row) * 5;
            const y = 17 + row * 11;
            const finish = Math.max(69, 229 - Math.abs(col - row * 1.6 - 0.7) * 42);
            polygon([[x, y], [x + 5, y - 6], [x + 16, y - 6], [x + 11, y]], finish);
            polygon([[x + 11, y], [x + 16, y - 6], [x + 16, y + 3], [x + 11, y + 9]], 78);
            rect(x, y, 11, 9, 103);
            rect(x + 2, y + 2, 7, 1, 245);
            rect(x + 2, y + 5, 4, 2, 0);
          }
        }
        line([[7, 51.5], [79, 51.5], [91, 38.5]], 150);
      },
      drawdown() {
        const equity = [[7, 43], [17, 38], [26, 39], [36, 28], [44, 31], [56, 22], [64, 23], [76, 13], [83, 16], [91, 8]];
        const shadow = equity.map(([x, y], i) => [x, y + (i % 2 ? 4 : 7)]);
        const benchmark = [[7, 43], [17, 39], [26, 41], [36, 29], [45, 52], [54, 57], [64, 45], [72, 48], [83, 31], [91, 29]];
        rect(6, 8, 1, 47, 93);
        rect(6, 54, 85, 1, 93);
        polygon([...equity, ...[...shadow].reverse()], 72);
        polygon([...benchmark, [91, 59], [7, 59]], 39);
        line(benchmark, 137, 1.6);
        line(shadow, 132, 1.2);
        line(equity, 255, 2);
      },
      terminal() {
        line([[6.5, 52.5], [6.5, 7.5], [89.5, 7.5], [89.5, 52.5], [6.5, 52.5]], 185);
        rect(7, 8, 82, 7, 184);
        for (let x = 11; x < 23; x += 5) rect(x, 10, 2, 3, 0);
        line([[12, 24], [18, 29], [12, 34]], 255, 2);
        rect(21, 33, 8, 2, 255);
        rect(12, 43, 15, 1, 133);
        const bars = [[37, 35, 43], [45, 30, 38], [53, 33, 40], [61, 26, 34], [69, 28, 35], [77, 21, 30]];
        for (const [x, top, bottom] of bars) {
          rect(x + 2, top - 3, 1, bottom - top + 6, 211);
          rect(x, top, 5, bottom - top, x % 3 === 1 ? 120 : 255);
        }
      },
      agent() {
        const hub = [48, 29];
        const satellites = [[14, 18], [27, 8], [70, 9], [82, 25], [74, 49], [35, 49], [12, 40]];
        line([...satellites, satellites[0]], 84);
        for (const satellite of satellites) line([hub, satellite], 177);
        node(...hub, 15, 113);
        node(...hub, 9, 255);
        node(...hub, 4, 0);
        satellites.forEach(([x, y], i) => {
          node(x, y, i % 2 ? 5 : 4, 255);
          rect(x - 1, y - 1, 2, 2, 0);
        });
      },
      flow() {
        for (let stageIndex = 0; stageIndex < 4; stageIndex++) {
          const x = 7 + stageIndex * 23;
          const y = stageIndex % 2 ? 25 : 16;
          rect(x, y, 15, 20, 159);
          rect(x + 1, y + 1, 13, 18, 18);
          rect(x + 2, y + 2, 11, 3, 255);
          for (let row = 0; row < 3; row++) rect(x + 3, y + 8 + row * 3, 9 - row * 2, 1, 198);
          if (stageIndex === 3) continue;
          const nextY = y === 16 ? 35 : 26;
          rect(x + 15, y + 10, 4, 1, 207);
          rect(x + 18, Math.min(y + 10, nextY), 1, 10, 207);
          polygon([[x + 19, nextY - 3], [x + 23, nextY + 0.5], [x + 19, nextY + 4]], 255);
        }
        rect(7, 52, 84, 1, 93);
        for (let x = 7; x < 87; x += 8) rect(x, 51, 4, 3, 206);
      },
      tree() {
        const levels = [[48], [26, 70], [15, 37, 59, 81], [9, 21, 31, 43, 53, 65, 75, 87]];
        levels.forEach((level, depth) => {
          const y = 9 + depth * 14;
          level.forEach((x, i) => {
            if (depth) {
              const parentX = levels[depth - 1][Math.floor(i / 2)];
              const selected = [0, 1, 2, 5][depth] === i;
              line([[parentX, y - 14], [parentX, y - 8], [x, y - 8], [x, y]], selected ? 255 : 140);
            }
            node(x, y, depth === 3 ? 3 : 4, 211);
          });
        });
        node(65, 51, 8, 91);
        node(65, 51, 5, 255);
        rect(64, 50, 2, 2, 0);
      },
      wave() {
        rect(5, 18, 86, 1, 105);
        for (let x = 6; x < 91; x += 2) {
          const envelope = Math.sin(Math.PI * (x - 3) / 90);
          const height = Math.round(2 + 15 * envelope * Math.abs(Math.sin(x * 0.31) * Math.cos(x * 0.12)));
          rect(x, 18 - height, 1, height * 2 + 1, x % 6 ? 255 : 153);
        }
        rect(5, 36, 86, 19, 146);
        for (let x = 7; x < 91; x += 5) {
          rect(x, 37, 2, 2, 0);
          rect(x, 52, 2, 2, 0);
        }
        for (let i = 0; i < 5; i++) {
          const x = 7 + i * 17;
          rect(x, 40, 14, 11, 13);
          polygon([[x, 50], [x + 4 + i, 42], [x + 10, 46], [x + 14, 43], [x + 14, 51], [x, 51]], 105 + i * 24);
        }
      }
    };
    art[canvas.dataset.artCanvas]?.();

    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const offset = (y * canvas.width + x) * 4;
        const bit = isWhite(image.data[offset] / 255, x, y) ? 255 : 0;
        image.data[offset] = image.data[offset + 1] = image.data[offset + 2] = bit;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  function makeMoonTexture(width, height) {
    const random = randomSequence(7283);
    const layers = [6, 13, 29, 59, 113].map((size, i) => {
      const rows = Math.ceil(size / 2);
      const grid = Float32Array.from({ length: size * (rows + 1) }, random);
      return { size, rows, grid, strength: 0.49 ** i };
    });
    const craters = [[0.38, 0.39, 0.085], [0.56, 0.63, 0.073], [0.64, 0.37, 0.055], [0.46, 0.51, 0.035]];
    for (let i = 0; i < 29; i++) craters.push([random(), random() * 0.88 + 0.06, 0.013 + random() ** 2 * 0.057]);

    const texture = new Float32Array(width * height);
    const smooth = t => t * t * (3 - 2 * t);
    for (let y = 0; y < height; y++) {
      const v = y / height;
      const latitudeScale = 2 * Math.max(0.12, Math.sin(v * Math.PI));
      for (let x = 0; x < width; x++) {
        const u = x / width;
        let surface = 0;
        for (const { size, rows, grid, strength } of layers) {
          const column = Math.floor(u * size);
          const row = Math.floor(v * rows);
          const nextColumn = (column + 1) % size;
          const across = smooth(u * size - column);
          const down = smooth(v * rows - row);
          const top = mix(grid[row * size + column], grid[row * size + nextColumn], across);
          const bottom = mix(grid[(row + 1) * size + column], grid[(row + 1) * size + nextColumn], across);
          surface += (mix(top, bottom, down) - 0.5) * strength;
        }
        for (const [craterX, craterY, radius] of craters) {
          const dy = (v - craterY) / radius;
          if (Math.abs(dy) > 1.18) continue;
          const gap = Math.abs(u - craterX);
          const dx = Math.min(gap, 1 - gap) * latitudeScale / radius;
          const distance = Math.hypot(dx, dy);
          const rim = Math.max(0, 1 - Math.abs(distance - 0.92) * 4.6);
          const bowl = Math.max(0, 1 - distance * distance);
          surface += rim * (0.12 - dx * 0.08 + dy * 0.05) - bowl * 0.29;
        }
        texture[y * width + x] = surface;
      }
    }
    return texture;
  }

  function createScene(canvas) {
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return null;

    const textureWidth = 256;
    const textureHeight = 128;
    const texture = makeMoonTexture(textureWidth, textureHeight);
    let image;
    let voidPixels;
    let stars;

    function resize(width, height) {
      const columns = Math.max(1, Math.ceil(width / 4));
      const rows = Math.max(1, Math.ceil(height / 4));
      if (image?.width === columns && image.height === rows) return;
      canvas.width = columns;
      canvas.height = rows;
      image = ctx.createImageData(columns, rows);
      voidPixels = new Uint8ClampedArray(image.data.length);
      for (let offset = 3; offset < voidPixels.length; offset += 4) voidPixels[offset] = 255;

      const random = randomSequence(64189);
      const count = Math.min(220, Math.ceil(columns * rows / 335));
      stars = Array.from({ length: count }, () => ({
        x: Math.floor(random() * columns),
        y: Math.floor(random() * rows),
        light: 36 + random() ** 2 * 120,
        phase: random() * turn,
        rate: 0.45 + random() * 1.15
      }));
    }

    function draw(width, height, arenaCenterY, orbitalMix, seconds) {
      const { data, width: columns, height: rows } = image;
      data.set(voidPixels);
      for (const { x, y, light, phase, rate } of stars) {
        const offset = (y * columns + x) * 4;
        const shimmer = light * (0.76 + 0.24 * Math.sin(seconds * rate + phase));
        data[offset] = data[offset + 1] = data[offset + 2] = shimmer;
      }

      const deckRadius = Math.min(width * 0.64, height * 0.83);
      const horizon = Math.min(height * 0.38, deckRadius * 0.83);
      const lift = 34 * Math.exp(-seconds * 2.6);
      const centerX = columns / 2;
      const centerY = mix(height + deckRadius - horizon + lift, arenaCenterY, orbitalMix) * rows / height;
      const radius = mix(deckRadius, Math.min(154, width * 0.245, height * 0.24), orbitalMix);
      const radiusX = radius * columns / width;
      const radiusY = radius * rows / height;
      const phase = (seconds * 0.013) % 1;

      const left = Math.max(0, Math.floor(centerX - radiusX));
      const right = Math.min(columns, Math.ceil(centerX + radiusX));
      const top = Math.max(0, Math.floor(centerY - radiusY));
      const bottom = Math.min(rows, Math.ceil(centerY + radiusY));
      for (let y = top; y < bottom; y++) {
        const ny = (y + 0.5 - centerY) / radiusY;
        if (Math.abs(ny) >= 1) continue;
        const textureRow = Math.floor((0.5 + Math.asin(ny) / Math.PI) * textureHeight);
        for (let x = left; x < right; x++) {
          const nx = (x + 0.5 - centerX) / radiusX;
          const depth = 1 - nx * nx - ny * ny;
          if (depth <= 0) continue;
          const nz = Math.sqrt(depth);
          const longitude = 0.5 + Math.atan2(nx, nz) / turn + phase;
          const textureColumn = Math.floor(longitude * textureWidth) % textureWidth;
          const terrain = texture[textureRow * textureWidth + textureColumn];
          const light = Math.max(0, -nx * 0.47 - ny * 0.58 + nz * 0.66);
          const rim = (1 - nz) ** 6 * light * 0.19;
          const luminance = 0.02 + light * (0.82 + terrain * 1.17) + rim;
          const offset = (y * columns + x) * 4;
          data[offset] = data[offset + 1] = data[offset + 2] = isWhite(luminance, x, y) ? 255 : 0;
        }
      }
      ctx.putImageData(image, 0, 0);
    }

    return { resize, draw };
  }

  const root = document.documentElement;
  const { i18n } = window.SITE_DATA;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const arena = document.getElementById("stageArena");
  const cards = [...arena.querySelectorAll(".dossier-card")];
  const deckButton = document.getElementById("modeDeckBtn");
  const orbitalButton = document.getElementById("modeOrbitalBtn");
  const title = document.getElementById("activeCardTitle");
  const counter = document.getElementById("stageCounter");
  const ctaLink = document.getElementById("stageCtaLink");
  const ctaText = document.getElementById("stageCtaText");
  const orbitalKicker = document.getElementById("orbitalKicker");
  const orbitalName = document.getElementById("orbitalName");
  const orbitalSub = document.getElementById("orbitalSub");
  const dotGroup = document.getElementById("stageDots");
  const scene = createScene(document.getElementById("ditherStageCanvas"));

  let activeIndex = 0;
  let mode = "deck";
  let hoveredCard = null;
  let inView = false;
  let frame = 0;
  let lastFrame;
  let elapsed = 0;
  let moonMix = 0;
  let stageWidth = 0;
  let stageHeight = 0;
  let arenaCenterY = 0;

  const wrap = index => (index + cards.length) % cards.length;
  const ordinal = index => String(index + 1).padStart(2, "0");
  const translate = key => (root.lang.toLowerCase().startsWith("en") ? i18n.en : i18n.zh)[key];

  function localize(element, key) {
    element.dataset.i18n = key;
    const text = translate(key);
    if (element.textContent !== text) element.textContent = text;
  }

  function updateOrbitalReadout() {
    const focusedCard = cards.includes(document.activeElement) ? document.activeElement : null;
    const card = mode === "orbital" ? (hoveredCard ?? focusedCard ?? cards[activeIndex]) : cards[activeIndex];
    const { tagKey, titleKey, metricKey, cardIdx } = card.dataset;
    orbitalKicker.textContent = `${translate(tagKey)} · ${ordinal(Number(cardIdx))}`;
    localize(orbitalName, titleKey);
    localize(orbitalSub, metricKey);
  }

  function updateHud() {
    const { titleKey, ctaKey, href, external } = cards[activeIndex].dataset;
    localize(title, titleKey);
    localize(ctaText, ctaKey);
    counter.textContent = `${ordinal(activeIndex)} / ${ordinal(cards.length - 1)}`;
    ctaLink.setAttribute("href", href);
    ctaLink.setAttribute("target", external === "true" ? "_blank" : "_self");
    if (external === "true") ctaLink.setAttribute("rel", "noopener noreferrer");
    else ctaLink.removeAttribute("rel");
    for (const [index, dot] of dots.entries()) {
      const label = translate(cards[index].dataset.titleKey);
      dot.classList.toggle("active", index === activeIndex);
      dot.setAttribute("aria-pressed", String(index === activeIndex));
      dot.setAttribute("aria-label", label);
      cards[index].setAttribute("aria-label", label);
    }
    updateOrbitalReadout();
  }

  function layoutCards() {
    const width = arena.clientWidth;
    const height = arena.clientHeight;
    const orbital = mode === "orbital";
    const styles = getComputedStyle(arena);
    const cardWidth = parseFloat(styles.getPropertyValue("--deck-card-width"));
    const cardHeight = parseFloat(styles.getPropertyValue("--deck-card-height"));
    const farTilt = 21 * Math.PI / 180;
    const farHalfWidth = 0.71 * (cardWidth * Math.cos(farTilt) + cardHeight * Math.sin(farTilt)) / 2;
    const spread = Math.min(1, Math.max(0.08, (width / 2 - 10 - farHalfWidth) / 545));
    const orbitScale = Math.min(1, (width - 24) / 620, (height - 20) / 500);
    const orbitX = Math.min(480, width * 0.375, (width - 24 - 152 * orbitScale) / 2);
    const orbitY = Math.min(212, height * 0.375, (height - 16 - 176 * orbitScale) / 2);
    const arc = [
      { x: 0, y: -16, scale: 1.06, tilt: 0, opacity: 1, z: 25 },
      { x: 295, y: 24, scale: 0.86, tilt: 11, opacity: 0.94, z: 18 },
      { x: 545, y: 96, scale: 0.71, tilt: 21, opacity: 0.78, z: 10 },
      { x: 680, y: 160, scale: 0.55, tilt: 28, opacity: 0, z: 1 }
    ];

    const half = Math.floor(cards.length / 2);
    for (const [index, card] of cards.entries()) {
      const offset = wrap(index - activeIndex + half) - half;
      const distance = Math.abs(offset);
      const hidden = !orbital && distance === 3;
      card.classList.toggle("is-orbital", orbital);
      card.classList.toggle("is-center", distance === 0);
      card.classList.toggle("is-side", !orbital && distance === 1);
      card.classList.toggle("is-far", !orbital && distance === 2);
      card.tabIndex = hidden ? -1 : 0;
      if (hidden) card.setAttribute("aria-hidden", "true");
      else card.removeAttribute("aria-hidden");
      if (distance === 0) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
      card.style.pointerEvents = hidden ? "none" : "";

      if (orbital) {
        const angle = index * turn / cards.length - Math.PI / 2;
        const x = Math.cos(angle) * orbitX;
        const y = Math.sin(angle) * orbitY;
        const tilt = Math.cos(angle) * 5;
        card.style.transform = `translate(${x}px, ${y}px) scale(${orbitScale}) rotate(${tilt}deg)`;
        card.style.opacity = distance === 0 ? "1" : "0.92";
        card.style.zIndex = "";
      } else {
        const { x, y, scale, tilt, opacity, z } = arc[distance];
        const side = Math.sign(offset);
        card.style.transform = `translate(${x * side * spread}px, ${y}px) scale(${scale}) rotate(${tilt * side}deg)`;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(z);
      }
    }
  }

  function drawScene() {
    if (!scene || !stageWidth || !stageHeight) return;
    const progress = motion.matches ? (mode === "orbital" ? 1 : 0) : moonMix;
    scene.draw(stageWidth, stageHeight, arenaCenterY, progress, motion.matches ? 2 : elapsed);
  }

  function animate(time) {
    frame = requestAnimationFrame(animate);
    const delta = lastFrame === undefined ? 0 : time - lastFrame;
    if (lastFrame !== undefined && delta < 32) return;
    lastFrame = time;
    elapsed += delta / 1000;
    moonMix = mix(moonMix, mode === "orbital" ? 1 : 0, 1 - Math.exp(-delta / 145));
    drawScene();
  }

  function updatePlayback() {
    const visible = inView && !document.hidden;
    const playing = visible && !motion.matches;
    stage.toggleAttribute("data-paused", !playing);
    if (!scene) return;
    if (playing) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = undefined;
      if (motion.matches) {
        moonMix = mode === "orbital" ? 1 : 0;
        if (visible) drawScene();
      }
    }
  }

  function resize() {
    stageWidth = stage.clientWidth;
    stageHeight = stage.clientHeight;
    arenaCenterY = arena.offsetTop + arena.clientHeight / 2;
    scene?.resize(stageWidth, stageHeight);
    layoutCards();
    if (inView && !document.hidden && !frame) drawScene();
  }

  function select(index, nextMode = mode) {
    activeIndex = wrap(index);
    mode = nextMode;
    hoveredCard = null;
    stage.dataset.mode = mode;
    for (const button of [deckButton, orbitalButton]) {
      const pressed = button.dataset.modeBtn === mode;
      button.classList.toggle("active", pressed);
      button.setAttribute("aria-pressed", String(pressed));
    }
    layoutCards();
    if (cards.includes(document.activeElement) && document.activeElement.tabIndex === -1) {
      cards[activeIndex].focus({ preventScroll: true });
    }
    updateHud();
    if (motion.matches) {
      moonMix = mode === "orbital" ? 1 : 0;
      if (inView && !document.hidden) drawScene();
    }
  }

  const dots = cards.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "stage-dot";
    dot.addEventListener("click", () => select(index));
    dotGroup.append(dot);
    return dot;
  });

  for (const [index, card] of cards.entries()) {
    card.setAttribute("role", "button");
    card.querySelector("[data-art-canvas]").setAttribute("aria-hidden", "true");
    card.addEventListener("click", () => {
      if (card.tabIndex === -1) return;
      if (mode === "orbital" || index !== activeIndex) select(index, "deck");
      else ctaLink.click();
    });
    card.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) card.click();
    });
    card.addEventListener("pointerenter", event => {
      if (mode !== "orbital" || event.pointerType === "touch") return;
      hoveredCard = card;
      updateOrbitalReadout();
    });
    card.addEventListener("pointerleave", () => {
      if (hoveredCard !== card) return;
      hoveredCard = null;
      updateOrbitalReadout();
    });
    card.addEventListener("focus", () => {
      hoveredCard = null;
      updateOrbitalReadout();
    });
  }
  arena.addEventListener("focusout", event => {
    if (mode === "orbital" && !cards.includes(event.relatedTarget)) {
      queueMicrotask(updateOrbitalReadout);
    }
  });

  deckButton.addEventListener("click", () => select(activeIndex, "deck"));
  orbitalButton.addEventListener("click", () => select(activeIndex, "orbital"));
  document.getElementById("prevCardBtn").addEventListener("click", () => select(activeIndex - 1));
  document.getElementById("nextCardBtn").addEventListener("click", () => select(activeIndex + 1));

  window.addEventListener("keydown", event => {
    if (!inView || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.target.matches?.("input, textarea, select") || event.target.isContentEditable) return;
    event.preventDefault();
    const focused = document.activeElement;
    select(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
    if (dots.includes(focused)) dots[activeIndex].focus({ preventScroll: true });
    else if (cards.includes(focused)) cards[activeIndex].focus({ preventScroll: true });
  });

  let wheelDistance = 0;
  let lastWheel = -Infinity;
  let lastStep = -Infinity;
  arena.addEventListener("wheel", event => {
    const { deltaX, deltaY, deltaMode, timeStamp } = event;
    if (event.ctrlKey || Math.abs(deltaX) <= Math.abs(deltaY) * 1.3) return;
    const pixels = deltaX * (deltaMode === 1 ? 16 : deltaMode === 2 ? arena.clientWidth : 1);
    if (timeStamp - lastWheel > 140 || Math.sign(pixels) !== Math.sign(wheelDistance)) wheelDistance = 0;
    lastWheel = timeStamp;
    if (timeStamp - lastStep < 420) return;
    wheelDistance += pixels;
    if (Math.abs(wheelDistance) < 28) return;
    select(activeIndex + Math.sign(wheelDistance));
    lastStep = timeStamp;
    wheelDistance = 0;
  }, { passive: true });

  function checkVisibility() {
    const { top, bottom } = stage.getBoundingClientRect();
    inView = bottom > 0 && top < window.innerHeight;
    updatePlayback();
  }

  new MutationObserver(updateHud).observe(root, { attributes: true, attributeFilter: ["lang"] });
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    observer.observe(arena);
  } else {
    window.addEventListener("resize", resize);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }).observe(stage);
  } else {
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);
  }
  document.addEventListener("visibilitychange", updatePlayback);
  motion.addEventListener("change", updatePlayback);

  for (const canvas of arena.querySelectorAll(".card-art-canvas[data-art-canvas]")) drawCardArt(canvas);
  resize();
  select(0);
  checkVisibility();
})();
