/* ============================================================
   DAGGER'S WORLD — Draw Live
   Local sketchpad by default. If js/config.js has a real
   FIREBASE_CONFIG, strokes sync through Firebase Realtime
   Database (free Spark plan) so every visitor draws on the
   same shared canvas in real time.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('drawCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const LOGICAL_W = 900;
  const LOGICAL_H = 560;
  const MAX_SEGMENTS = 4000; // soft cap on shared-canvas history kept in memory

  const $ = id => document.getElementById(id);
  const liveBadge = $('drawLiveBadge');
  const liveText  = $('drawLiveText');
  const hint      = $('drawHint');

  /* ── Canvas resolution (crisp on high-DPI screens) ──────── */
  const dpr = window.devicePixelRatio || 1;
  canvas.width  = LOGICAL_W * dpr;
  canvas.height = LOGICAL_H * dpr;
  ctx.scale(dpr, dpr);
  ctx.lineCap  = 'round';
  ctx.lineJoin = 'round';

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (LOGICAL_W / rect.width),
      y: (e.clientY - rect.top)  * (LOGICAL_H / rect.height),
    };
  }

  /* ── Drawing state ───────────────────────────────────────── */
  const clientId = 'c_' + Math.random().toString(36).slice(2, 10);
  let currentColor = '#f0f0ff';
  let currentSize  = 6;
  let isEraser     = false;
  let drawing      = false;
  let lastPos      = null;
  let strokeId     = null;
  let strokeSeq    = 0;
  let hasDrawn     = false;

  const allSegments  = [];          // { key, x0,y0,x1,y1,color,size,mode }
  const myStrokeIds  = [];          // finished strokes drawn by this client
  const strokeKeyMap = new Map();   // strokeId -> [segment keys]

  /* ── Firebase (optional) ─────────────────────────────────── */
  let dbRef = null;
  let presenceRef = null;
  const fbConfig = window.CONFIG && CONFIG.FIREBASE_CONFIG;
  const fbConfigured = fbConfig
    && fbConfig.apiKey && !/^YOUR_/.test(fbConfig.apiKey)
    && fbConfig.databaseURL && !/^YOUR_/.test(fbConfig.databaseURL);

  if (fbConfigured && window.firebase) {
    try {
      firebase.initializeApp(fbConfig);
      const db = firebase.database();
      dbRef = db.ref('draw-canvas/segments');
      presenceRef = db.ref('draw-canvas/presence');

      liveBadge.classList.add('is-live');
      liveText.textContent = 'Live — connecting…';
      hint.textContent = 'This is a shared canvas — everyone here right now is drawing on the same picture, live.';

      dbRef.limitToLast(MAX_SEGMENTS).on('child_added', snap => {
        const seg = snap.val();
        if (!seg) return;
        registerSegment(snap.key, seg);
        paintSegment(seg);
      });
      dbRef.on('child_removed', snap => {
        const i = allSegments.findIndex(s => s.key === snap.key);
        if (i !== -1) allSegments.splice(i, 1);
        redrawAll();
      });

      const myPresence = presenceRef.child(clientId);
      db.ref('.info/connected').on('value', snap => {
        if (snap.val() === true) {
          myPresence.set(true);
          myPresence.onDisconnect().remove();
        }
      });
      presenceRef.on('value', snap => {
        const n = snap.numChildren();
        liveText.textContent = `Live — ${n} drawing now`;
      });
    } catch (err) {
      console.warn('Firebase init failed, falling back to local sketch mode:', err);
      dbRef = null;
    }
  }

  function registerSegment(key, seg) {
    allSegments.push({ key, ...seg });
    if (seg.uid === clientId && seg.strokeId) {
      let keys = strokeKeyMap.get(seg.strokeId);
      if (!keys) { keys = []; strokeKeyMap.set(seg.strokeId, keys); }
      keys.push(key);
    }
    hasDrawn = true;
  }

  function paintSegment(seg) {
    ctx.globalCompositeOperation = seg.mode === 'erase' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = seg.color;
    ctx.lineWidth = seg.size;
    ctx.beginPath();
    ctx.moveTo(seg.x0, seg.y0);
    ctx.lineTo(seg.x1, seg.y1);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
  }

  function redrawAll() {
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
    allSegments.forEach(paintSegment);
  }

  /* ── Commit a segment (draw + optionally sync) ──────────── */
  function commitSegment(x0, y0, x1, y1) {
    const seg = {
      x0, y0, x1, y1,
      color: isEraser ? '#000000' : currentColor,
      size: currentSize,
      mode: isEraser ? 'erase' : 'draw',
      uid: clientId,
      strokeId,
    };

    if (dbRef) {
      dbRef.push(seg); // child_added fires locally right away (optimistic write)
    } else {
      const key = 'local_' + (strokeSeq++);
      registerSegment(key, seg);
      paintSegment(seg);
    }
  }

  /* ── Pointer input ───────────────────────────────────────── */
  canvas.addEventListener('pointerdown', e => {
    drawing = true;
    strokeId = clientId + '_' + Date.now() + '_' + (strokeSeq++);
    lastPos = getPos(e);
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', e => {
    if (!drawing) return;
    const pos = getPos(e);
    commitSegment(lastPos.x, lastPos.y, pos.x, pos.y);
    lastPos = pos;
  });

  function endStroke() {
    if (!drawing) return;
    drawing = false;
    if (strokeId) myStrokeIds.push(strokeId);
    strokeId = null;
  }
  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointerleave', endStroke);
  canvas.addEventListener('pointercancel', endStroke);

  /* ── Toolbar: color swatches ─────────────────────────────── */
  const colorPicker = $('drawColorPicker');
  document.querySelectorAll('.draw-swatch[data-color]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentColor = btn.dataset.color;
      isEraser = false;
      colorPicker.value = currentColor;
      document.querySelectorAll('.draw-swatch[data-color]').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      setEraserActive(false);
    });
  });

  colorPicker.addEventListener('input', () => {
    currentColor = colorPicker.value;
    isEraser = false;
    document.querySelectorAll('.draw-swatch[data-color]').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    setEraserActive(false);
  });

  /* ── Toolbar: brush size ──────────────────────────────────── */
  $('drawBrushSize').addEventListener('input', e => {
    currentSize = Number(e.target.value);
  });

  /* ── Toolbar: eraser ──────────────────────────────────────── */
  const eraserBtn = $('drawEraserBtn');
  function setEraserActive(on) {
    isEraser = on;
    eraserBtn.classList.toggle('active', on);
    eraserBtn.setAttribute('aria-pressed', String(on));
  }
  eraserBtn.addEventListener('click', () => setEraserActive(!isEraser));

  /* ── Toolbar: undo ────────────────────────────────────────── */
  $('drawUndoBtn').addEventListener('click', () => {
    const lastId = myStrokeIds.pop();
    if (!lastId) return;

    if (dbRef) {
      const keys = strokeKeyMap.get(lastId) || [];
      strokeKeyMap.delete(lastId);
      keys.forEach(key => dbRef.child(key).remove()); // triggers child_removed → redraw
    } else {
      for (let i = allSegments.length - 1; i >= 0; i--) {
        if (allSegments[i].strokeId === lastId) allSegments.splice(i, 1);
      }
      redrawAll();
    }
  });

  /* ── Toolbar: clear ───────────────────────────────────────── */
  $('drawClearBtn').addEventListener('click', () => {
    if (dbRef) {
      // Only clears this visitor's local view — the shared drawing is
      // preserved for everyone else, same as any other collaborative wall.
      allSegments.length = 0;
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      if (window.toast) toast('View Cleared', 'Your screen is cleared — the shared drawing is untouched for other visitors', 'info');
    } else {
      allSegments.length = 0;
      myStrokeIds.length = 0;
      hasDrawn = false;
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
    }
  });

  /* ── Actions: download ────────────────────────────────────── */
  $('drawDownloadBtn').addEventListener('click', () => {
    if (!hasDrawn) {
      if (window.toast) toast('Nothing to Save', 'Draw something first', 'error');
      return;
    }
    const link = document.createElement('a');
    link.download = `daggers-world-sketch-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  });

  /* ── Actions: send to mint form ───────────────────────────── */
  $('drawUseInMintBtn').addEventListener('click', () => {
    if (!hasDrawn) {
      if (window.toast) toast('Nothing to Mint Yet', 'Draw something first', 'error');
      return;
    }
    canvas.toBlob(blob => {
      if (!blob) return;
      const file = new File([blob], `daggers-world-sketch-${Date.now()}.png`, { type: 'image/png' });
      if (typeof window.loadArtworkIntoMintForm === 'function') {
        window.loadArtworkIntoMintForm(file);
        document.getElementById('mint')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.toast) toast('Sketch Loaded', 'Your drawing is ready in the mint form below', 'success');
      }
    }, 'image/png');
  });
});
