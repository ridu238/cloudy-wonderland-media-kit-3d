"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CAMERA_PARTS, DIAL_MODES } from "../../data/interactiveData";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawMonitorScreen(canvas, modeObj) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  // Cloudy Wonderland live viewfinder UI on rear LCD
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#1c1f4e");
  grad.addColorStop(0.55, "#3b2c6f");
  grad.addColorStop(1, "#121736");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Rule-of-thirds grid
  ctx.strokeStyle = "rgba(226, 190, 105, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w / 3, 28);
  ctx.lineTo(w / 3, h - 28);
  ctx.moveTo((w * 2) / 3, 28);
  ctx.lineTo((w * 2) / 3, h - 28);
  ctx.moveTo(16, h / 3);
  ctx.lineTo(w - 16, h / 3);
  ctx.moveTo(16, (h * 2) / 3);
  ctx.lineTo(w - 16, (h * 2) / 3);
  ctx.stroke();

  // Mode badge top-left
  ctx.fillStyle = "#e2be69";
  ctx.beginPath();
  ctx.roundRect(14, 14, 108, 34, 8);
  ctx.fill();
  ctx.fillStyle = "#0b1026";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText(modeObj.code, 26, 37);

  // Center focus brackets
  ctx.strokeStyle = "#f9e4ad";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(w / 2 - 42, h / 2 - 30, 84, 60);

  // Bottom exposure bar
  ctx.fillStyle = "rgba(11, 16, 38, 0.85)";
  ctx.fillRect(0, h - 38, w, 38);
  ctx.fillStyle = "#f8f0dc";
  ctx.font = "600 15px sans-serif";
  ctx.fillText(`MOD: ${modeObj.title}`, 16, h - 13);
  ctx.fillStyle = "#f5db94";
  ctx.fillText(modeObj.ev, w - 92, h - 13);
}

export default function Camera3DGame({ initialMode = "explore", onComplete }) {
  const [mode, setMode] = useState(initialMode); // "explore" | "match3d"
  const [selectedPartId, setSelectedPartId] = useState("dial_mode");
  const [activeDialIdx, setActiveDialIdx] = useState(0);
  const [flashPopped, setFlashPopped] = useState(false);
  const [autoSpin, setAutoSpin] = useState(false);

  // Match 3D state
  const [trayParts, setTrayParts] = useState(() => shuffle(CAMERA_PARTS));
  const [matchedIds, setMatchedIds] = useState(() => new Set());
  const [pickedCardId, setPickedCardId] = useState(null);
  const [dragOverPinId, setDragOverPinId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const mountRef = useRef(null);
  const pinRefs = useRef({});
  const cameraObjRef = useRef(null);
  const controlsRef = useRef(null);
  const targetCamPosRef = useRef(null);
  const dialGroupRef = useRef(null);
  const flashGroupRef = useRef(null);
  const flashLightRef = useRef(null);
  const monitorCanvasRef = useRef(null);
  const monitorTexRef = useRef(null);
  const autoSpinRef = useRef(autoSpin);
  const flashTimerRef = useRef(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoSpin;
    }
  }, [autoSpin]);

  // Update 3D Dial rotation & rear LCD texture when Dial Mode changes
  useEffect(() => {
    const modeObj = DIAL_MODES[activeDialIdx] || DIAL_MODES[0];
    if (dialGroupRef.current) {
      dialGroupRef.current.rotation.y = (activeDialIdx / DIAL_MODES.length) * Math.PI * 1.4;
    }
    if (monitorCanvasRef.current && monitorTexRef.current) {
      drawMonitorScreen(monitorCanvasRef.current, modeObj);
      monitorTexRef.current.needsUpdate = true;
    }
  }, [activeDialIdx]);

  // Update 3D pop-up Flash height
  useEffect(() => {
    if (flashGroupRef.current) {
      flashGroupRef.current.position.y = flashPopped ? 1.56 : 1.18;
    }
  }, [flashPopped]);

  // Build Three.js DSLR Camera scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.8, 1.5, 4.6);
    cameraObjRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 7.2;
    controls.autoRotate = autoSpinRef.current;
    controls.autoRotateSpeed = 1.4;
    controls.addEventListener("start", () => {
      targetCamPosRef.current = null;
    });
    controlsRef.current = controls;

    // Studio Lighting (Warm royal key + cool rim)
    scene.add(new THREE.AmbientLight(0xd9d2f5, 0.9));
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x8b6fe8, 1.25);
    fillLight.position.set(-5, 2, 3);
    scene.add(fillLight);

    const backLight = new THREE.DirectionalLight(0xf6d98e, 1.3);
    backLight.position.set(0, 4, -6);
    scene.add(backLight);

    const flashBurst = new THREE.PointLight(0xffffff, 0, 10);
    flashBurst.position.set(0.1, 1.7, 1.1);
    scene.add(flashBurst);
    flashLightRef.current = flashBurst;

    // Materials
    const matBody = new THREE.MeshStandardMaterial({
      color: 0x191c28,
      roughness: 0.45,
      metalness: 0.25,
    });
    const matGrip = new THREE.MeshStandardMaterial({
      color: 0x10121a,
      roughness: 0.85,
      metalness: 0.1,
    });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xe2be69,
      roughness: 0.28,
      metalness: 0.85,
    });
    const matChrome = new THREE.MeshStandardMaterial({
      color: 0xc8ccd8,
      roughness: 0.25,
      metalness: 0.88,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x2c1b6b,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
    });

    const dslr = new THREE.Group();
    scene.add(dslr);

    // 1. Main Camera Chassis
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.82, 1.25), matBody);
    dslr.add(body);

    // Ergonomic Right-hand Grip (at -X from front)
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 1.78, 24), matGrip);
    grip.position.set(-1.18, -0.02, 0.24);
    dslr.add(grip);

    // Top Pentaprism + Gold Trim
    const prism = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.56, 1.12), matBody);
    prism.position.set(0.1, 1.08, -0.02);
    dslr.add(prism);

    const hotShoe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), matGold);
    hotShoe.position.set(0.1, 1.38, -0.15);
    dslr.add(hotShoe);

    // 2. Pop-up Flash Unit (index 6)
    const flashGroup = new THREE.Group();
    flashGroup.position.set(0.1, 1.18, 0.28);
    const flashArm = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 0.54), matBody);
    const flashWindow = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.16, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xf8f9ff, emissive: 0xffe4a3, emissiveIntensity: 0.35 })
    );
    flashWindow.position.set(0, 0, 0.27);
    flashGroup.add(flashArm, flashWindow);
    dslr.add(flashGroup);
    flashGroupRef.current = flashGroup;

    // 3. Dial Mode (index 1)
    const dialGroup = new THREE.Group();
    dialGroup.position.set(-0.88, 0.96, 0.05);
    const dialBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.16, 24), matGrip);
    const dialRing = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.04, 24), matGold);
    dialRing.position.y = 0.07;
    const dialMarker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.18), matGold);
    dialMarker.position.set(0, 0.09, 0.1);
    dialGroup.add(dialBase, dialRing, dialMarker);
    dslr.add(dialGroup);
    dialGroupRef.current = dialGroup;

    // 4. Shutter Button (index 2)
    const shutterCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.07, 24), matGold);
    shutterCollar.position.set(-1.18, 0.84, 0.46);
    shutterCollar.rotation.x = 0.45;
    const shutterBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.09, 24), matChrome);
    shutterBtn.position.set(-1.18, 0.87, 0.48);
    shutterBtn.rotation.x = 0.45;
    dslr.add(shutterCollar, shutterBtn);

    // 5. Lens Mount + Barrel + Focus Ring + Glass (indices 3 & 4)
    const lensGroup = new THREE.Group();
    lensGroup.position.set(0.1, -0.05, 0.64);

    const mountRing = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.1, 36), matChrome);
    mountRing.rotation.x = Math.PI / 2;
    lensGroup.add(mountRing);

    const barrelRear = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.8, 0.65, 36), matBody);
    barrelRear.rotation.x = Math.PI / 2;
    barrelRear.position.z = 0.36;
    lensGroup.add(barrelRear);

    // Gold decorative ring + Focus ring
    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.025, 12, 48), matGold);
    goldRing.position.z = 0.62;
    lensGroup.add(goldRing);

    const focusRing = new THREE.Mesh(new THREE.CylinderGeometry(0.81, 0.81, 0.38, 36), matGrip);
    focusRing.rotation.x = Math.PI / 2;
    focusRing.position.z = 0.84;
    lensGroup.add(focusRing);

    const barrelFront = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.77, 0.34, 36), matBody);
    barrelFront.rotation.x = Math.PI / 2;
    barrelFront.position.z = 1.15;
    lensGroup.add(barrelFront);

    const frontGlass = new THREE.Mesh(new THREE.SphereGeometry(0.66, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35), matGlass);
    frontGlass.rotation.x = Math.PI / 2;
    frontGlass.position.z = 0.86;
    lensGroup.add(frontGlass);

    dslr.add(lensGroup);

    // 6. Lens Release Button (index 5)
    const releaseBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 18), matGold);
    releaseBtn.rotation.x = Math.PI / 2;
    releaseBtn.position.set(0.98, -0.18, 0.65);
    dslr.add(releaseBtn);

    // 7. Memory Card Door & SD Card (index 7)
    const sdSlot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.62), matGrip);
    sdSlot.position.set(-1.51, -0.05, -0.15);
    const sdCard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.34), matGold);
    sdCard.position.set(-1.55, -0.05, -0.15);
    dslr.add(sdSlot, sdCard);

    // 8. Rear Viewfinder Eyepiece (index 8)
    const vfFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.38, 0.24), matGrip);
    vfFrame.position.set(0.1, 0.72, -0.68);
    const vfGlass = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.05), matGlass);
    vfGlass.position.set(0.1, 0.72, -0.8);
    dslr.add(vfFrame, vfGlass);

    // 9. Rear Monitor LCD with Live CanvasTexture (index 9)
    const lcdCanvas = document.createElement("canvas");
    lcdCanvas.width = 480;
    lcdCanvas.height = 320;
    drawMonitorScreen(lcdCanvas, DIAL_MODES[0]);
    monitorCanvasRef.current = lcdCanvas;

    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.colorSpace = THREE.SRGBColorSpace;
    monitorTexRef.current = lcdTex;

    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(1.76, 1.18, 0.08), matGrip);
    lcdBezel.position.set(0.12, -0.18, -0.64);
    const lcdScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.62, 1.06),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdScreen.rotation.y = Math.PI;
    lcdScreen.position.set(0.12, -0.18, -0.685);
    dslr.add(lcdBezel, lcdScreen);

    // ResizeObserver for crisp responsiveness
    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const projVec = new THREE.Vector3();
    const toCam = new THREE.Vector3();
    const partNormal = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (targetCamPosRef.current) {
        camera.position.lerp(targetCamPosRef.current, 0.08);
        if (camera.position.distanceTo(targetCamPosRef.current) < 0.04) {
          targetCamPosRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      // Project 9 3D pin positions to DOM buttons & hide back-facing/occluded pins
      const cw = container.clientWidth || 640;
      const ch = container.clientHeight || 420;

      for (const p of CAMERA_PARTS) {
        const el = pinRefs.current[p.id];
        if (!el) continue;

        projVec.set(p.pos[0], p.pos[1], p.pos[2]);
        toCam.copy(camera.position).sub(projVec).normalize();

        if (Array.isArray(p.normal)) {
          partNormal.set(p.normal[0], p.normal[1], p.normal[2]).normalize();
        } else {
          partNormal.copy(projVec).normalize();
        }

        const facing = partNormal.dot(toCam);

        projVec.project(camera);
        const visible = facing >= 0.08 && projVec.z <= 1;

        if (!visible) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          continue;
        }

        const sx = (projVec.x * 0.5 + 0.5) * cw;
        const sy = (-projVec.y * 0.5 + 0.5) * ch;

        el.style.transform = `translate(-50%, -50%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
        el.style.opacity = "1";
        el.style.visibility = "visible";
        el.style.pointerEvents = "auto";
        el.style.zIndex = "6";
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      ro.disconnect();
      controls.dispose();
      lcdTex.dispose();
      renderer.dispose();
    };
  }, []);

  const focusView = (coords) => {
    setAutoSpin(false);
    targetCamPosRef.current = new THREE.Vector3(coords[0], coords[1], coords[2]);
  };

  const triggerFlash = () => {
    setFlashPopped(true);
    if (flashLightRef.current) {
      flashLightRef.current.intensity = 10;
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      flashTimerRef.current = setTimeout(() => {
        if (flashLightRef.current) flashLightRef.current.intensity = 0;
      }, 220);
    }
  };

  const selectedPart = useMemo(
    () => CAMERA_PARTS.find((p) => p.id === selectedPartId) || CAMERA_PARTS[0],
    [selectedPartId]
  );

  // Match 3D logic (Drag & Drop OR Tap-to-Place)
  const attemptMatch = (cardId, pinId) => {
    if (!cardId || matchedIds.has(pinId)) return;
    if (cardId === pinId) {
      const part = CAMERA_PARTS.find((p) => p.id === pinId);
      const nextMatched = new Set([...matchedIds, pinId]);
      setMatchedIds(nextMatched);
      setPickedCardId(null);
      setFeedback({ ok: true, msg: `Tepat! #${part.num} ialah ${part.name} — ${part.shortDesc}` });
      if (part) focusView(part.focusCam);
      if (nextMatched.size === CAMERA_PARTS.length) {
        onComplete?.();
      }
    } else {
      const targetPin = CAMERA_PARTS.find((p) => p.id === pinId);
      const cardPart = CAMERA_PARTS.find((p) => p.id === cardId);
      setFeedback({
        ok: false,
        msg: `Kurang tepat: Pin #${targetPin?.num} bukan ${cardPart?.name}. Petunjuk: ${cardPart?.tip}`,
      });
    }
  };

  const resetMatch = () => {
    setMatchedIds(new Set());
    setTrayParts(shuffle(CAMERA_PARTS));
    setPickedCardId(null);
    setFeedback(null);
    focusView([2.8, 1.5, 4.6]);
  };

  const remainingCards = trayParts.filter((p) => !matchedIds.has(p.id));
  const allMatched = matchedIds.size === CAMERA_PARTS.length;

  return (
    <div className="igame">
      {/* Top Mode & Camera Angle Controls */}
      <div className="igame__toolbar">
        <div className="igame__tabs" role="tablist" aria-label="Pilih mod kamera 3D">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "explore"}
            className={`igame__tab${mode === "explore" ? " igame__tab--active" : ""}`}
            onClick={() => setMode("explore")}
          >
            Mod Teroka 3D
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "match3d"}
            className={`igame__tab${mode === "match3d" ? " igame__tab--active" : ""}`}
            onClick={() => setMode("match3d")}
          >
            Permainan Padanan 3D ({matchedIds.size}/9)
          </button>
        </div>

        <div className="igame__presets">
          <button type="button" className="igame__chip" onClick={() => focusView([0.4, 0.8, 4.8])}>
            Depan
          </button>
          <button type="button" className="igame__chip" onClick={() => focusView([0.2, 0.9, -4.6])}>
            Belakang
          </button>
          <button type="button" className="igame__chip" onClick={() => focusView([-4.0, 0.5, -1.2])}>
            Sisi
          </button>
          <button type="button" className="igame__chip" onClick={() => focusView([-0.4, 4.6, 1.8])}>
            Atas
          </button>
          <button
            type="button"
            className={`igame__chip${autoSpin ? " igame__chip--active" : ""}`}
            onClick={() => setAutoSpin((v) => !v)}
          >
            {autoSpin ? "Henti Pusing" : "Auto-Pusing 360°"}
          </button>
        </div>
      </div>

      {/* Main Split Workspace: 3D Stage + Right/Bottom Control */}
      <div className="cam3d-layout">
        <div className="cam3d-stage">
          <div ref={mountRef} className="cam3d-canvas-host" />
          <div className="cam3d-pins" aria-label="9 Pin Bahagian Kamera 3D">
            {CAMERA_PARTS.map((p) => {
              const isMatched = mode === "match3d" && matchedIds.has(p.id);
              const isSelected = mode === "explore" && selectedPartId === p.id;
              const isOver = dragOverPinId === p.id;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    pinRefs.current[p.id] = el;
                  }}
                  type="button"
                  className={`cam3d-pin${isSelected ? " cam3d-pin--selected" : ""}${
                    isMatched ? " cam3d-pin--matched" : ""
                  }${isOver ? " cam3d-pin--over" : ""}`}
                  onClick={() => {
                    if (mode === "explore") {
                      setSelectedPartId(p.id);
                      focusView(p.focusCam);
                    } else if (pickedCardId) {
                      attemptMatch(pickedCardId, p.id);
                    } else {
                      focusView(p.focusCam);
                      setFeedback({
                        ok: true,
                        msg: `Pin #${p.num}: Pilih atau seret kad nama fitur dari senarai kanan ke pin ini.`,
                      });
                    }
                  }}
                  onDragOver={(e) => {
                    if (mode !== "match3d" || isMatched) return;
                    e.preventDefault();
                    setDragOverPinId(p.id);
                  }}
                  onDragLeave={() => setDragOverPinId(null)}
                  onDrop={(e) => {
                    if (mode !== "match3d") return;
                    e.preventDefault();
                    setDragOverPinId(null);
                    const cardId = e.dataTransfer.getData("text/plain");
                    attemptMatch(cardId, p.id);
                  }}
                >
                  <span>{isMatched ? "✓" : p.num}</span>
                  {mode === "match3d" && isMatched && <small>{p.name}</small>}
                </button>
              );
            })}
          </div>
          <p className="cam3d-hint">
            Seret kamera untuk pusing 360° · Cubit / skrol untuk zum
          </p>
        </div>

        {/* Right Panel: Explore Info OR Match 3D Tray */}
        {mode === "explore" ? (
          <aside className="cam3d-panel">
            <div className="cam3d-card">
              <span className="igame__badge">Bahagian #{selectedPart.num} daripada 9</span>
              <h3>{selectedPart.name}</h3>
              <p>{selectedPart.shortDesc}</p>
              <p className="cam3d-tip">{selectedPart.tip}</p>

              {/* Live Dial Mode Simulator */}
              {selectedPart.id === "dial_mode" && (
                <div className="cam3d-subbox">
                  <strong>Uji Putar Dial Mode (lihat Monitor Belakang!):</strong>
                  <div className="cam3d-dial-grid">
                    {DIAL_MODES.map((dm, idx) => (
                      <button
                        key={dm.code}
                        type="button"
                        className={`igame__chip${activeDialIdx === idx ? " igame__chip--active" : ""}`}
                        onClick={() => setActiveDialIdx(idx)}
                      >
                        {dm.code}
                      </button>
                    ))}
                  </div>
                  <p className="cam3d-subdesc">{DIAL_MODES[activeDialIdx].desc}</p>
                </div>
              )}

              {/* Live Flash Simulator */}
              {selectedPart.id === "flash" && (
                <div className="cam3d-subbox">
                  <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={triggerFlash}>
                    ⚡ Uji Kilat Flash
                  </button>
                  <button
                    type="button"
                    className="igame__chip"
                    style={{ marginLeft: 8 }}
                    onClick={() => setFlashPopped((v) => !v)}
                  >
                    {flashPopped ? "Tutup Flash" : "Angkat Flash"}
                  </button>
                </div>
              )}
            </div>

            <div className="cam3d-list">
              {CAMERA_PARTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`cam3d-list-item${selectedPartId === p.id ? " cam3d-list-item--active" : ""}`}
                  onClick={() => {
                    setSelectedPartId(p.id);
                    focusView(p.focusCam);
                  }}
                >
                  <span>{p.num}</span>
                  <strong>{p.name}</strong>
                </button>
              ))}
            </div>
          </aside>
        ) : (
          <aside className="cam3d-panel">
            <div className="cam3d-card">
              <div className="cam3d-score-row">
                <span className="igame__badge">Padanan 3D Bebas</span>
                <strong className="igame__score">Markah: {matchedIds.size} / 9</strong>
              </div>
              <p className="cam3d-subdesc">
                Pusing kamera 360° untuk cari pin 1–9, kemudian <strong>seret kad</strong> ke pin (atau <strong>ketik kad → ketik pin</strong>).
              </p>

              {feedback && (
                <div className={`igame__alert ${feedback.ok ? "igame__alert--ok" : "igame__alert--err"}`}>
                  {feedback.msg}
                </div>
              )}

              {allMatched ? (
                <div className="igame__win">
                  <h4>Tahniah! Semua 9 Fitur Kamera Berjaya Dipadankan!</h4>
                  <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={resetMatch}>
                    Main Semula
                  </button>
                </div>
              ) : (
                <div className="cam3d-tray">
                  {remainingCards.map((card) => (
                    <div
                      key={card.id}
                      role="button"
                      tabIndex={0}
                      draggable
                      className={`igame__drag-card${pickedCardId === card.id ? " igame__drag-card--picked" : ""}`}
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", card.id);
                        setPickedCardId(card.id);
                      }}
                      onClick={() => setPickedCardId((cur) => (cur === card.id ? null : card.id))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setPickedCardId((cur) => (cur === card.id ? null : card.id));
                        }
                      }}
                    >
                      <span>⋮⋮</span>
                      <strong>{card.name}</strong>
                    </div>
                  ))}
                </div>
              )}

              {!allMatched && matchedIds.size > 0 && (
                <button type="button" className="igame__chip" onClick={resetMatch}>
                  Set Semula
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
