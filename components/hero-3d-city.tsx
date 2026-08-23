"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function Hero3DCity() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check for WebGL support
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    let animationFrameId: number;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // -------------------------------------------------------------
    // 1. SCENE & CAMERA SETUP
    // -------------------------------------------------------------
    const scene = new THREE.Scene();
    // 80s Sunset Atmospheric Fog
    scene.fog = new THREE.FogExp2(0x190c33, 0.013);

    const isMobile = width < 768;
    const camera = new THREE.PerspectiveCamera(isMobile ? 58 : 48, width / height, 0.1, 1000);
    // Position camera just behind and slightly above the hero sports car
    camera.position.set(0.6, 2.2, 7.8);
    camera.lookAt(0, 1.6, -18);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // -------------------------------------------------------------
    // 2. LIGHTING (Neon Miami Palette)
    // -------------------------------------------------------------
    // Twilight Ambient
    const ambientLight = new THREE.AmbientLight(0x28194a, 1.4);
    scene.add(ambientLight);

    // Sunset Horizon Directional Light (Warm Sunset Pink / Orange)
    const sunsetLight = new THREE.DirectionalLight(0xff6fa8, 1.8);
    sunsetLight.position.set(0, 5, -80);
    scene.add(sunsetLight);

    // Sky Zenith Fill Light (Deep Cyan / Navy)
    const skyLight = new THREE.DirectionalLight(0x22d3ee, 0.8);
    skyLight.position.set(10, 20, 10);
    scene.add(skyLight);

    // Car Taillight Point Lights
    const leftTaillightPoint = new THREE.PointLight(0xff0055, 3.5, 6, 2);
    leftTaillightPoint.position.set(0.95, 0.75, 2.0);
    scene.add(leftTaillightPoint);

    const rightTaillightPoint = new THREE.PointLight(0xff0055, 3.5, 6, 2);
    rightTaillightPoint.position.set(1.65, 0.75, 2.0);
    scene.add(rightTaillightPoint);

    // -------------------------------------------------------------
    // 3. SKYDOME & RETRO HORIZON SUN
    // -------------------------------------------------------------
    // Sky Dome with Sunset Gradient
    const skyVertexShader = `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const skyFragmentShader = `
      varying vec3 vWorldPosition;
      void main() {
        vec3 norm = normalize(vWorldPosition);
        float y = max(0.0, norm.y);
        
        // Gradient from Deep Navy (top) -> Dark Purple -> Sunset Pink/Magenta (horizon)
        vec3 zenithColor = vec3(0.03, 0.04, 0.14);   // #080b24
        vec3 midColor    = vec3(0.13, 0.06, 0.27);   // #211044
        vec3 horizonColor= vec3(0.96, 0.35, 0.65);   // #f472b6
        vec3 glowColor   = vec3(1.0, 0.17, 0.55);    // #ff2d8d
        
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, y));
        col = mix(col, zenithColor, smoothstep(0.22, 0.8, y));
        
        // Horizon warm neon glow band
        float horizonGlow = exp(-y * 14.0) * 0.45;
        col += glowColor * horizonGlow;
        
        gl_FragColor = vec4(col, 1.0);
      }
    `;
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: skyVertexShader,
      fragmentShader: skyFragmentShader,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 24), skyMat);
    scene.add(skyDome);

    // Glowing Retro Sun Disc on the horizon
    const sunCanvas = document.createElement("canvas");
    sunCanvas.width = 256;
    sunCanvas.height = 256;
    const sCtx = sunCanvas.getContext("2d")!;
    const sGrad = sCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    sGrad.addColorStop(0, "rgba(255, 245, 230, 1.0)");
    sGrad.addColorStop(0.3, "rgba(255, 180, 220, 0.95)");
    sGrad.addColorStop(0.7, "rgba(255, 75, 150, 0.6)");
    sGrad.addColorStop(1, "rgba(124, 58, 237, 0)");
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);

    const sunTexture = new THREE.CanvasTexture(sunCanvas);
    const sunMat = new THREE.SpriteMaterial({
      map: sunTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.95,
    });
    const sunSprite = new THREE.Sprite(sunMat);
    sunSprite.position.set(3, 4.5, -95);
    sunSprite.scale.set(32, 32, 1);
    scene.add(sunSprite);

    // Distant Mountain Silhouette
    const mountainShape = new THREE.Shape();
    mountainShape.moveTo(-160, -10);
    const mPoints = [
      [-160, 0], [-130, 5], [-110, 2], [-90, 8], [-70, 3], [-50, 6],
      [-30, 2], [-10, 4.5], [10, 2], [30, 7], [50, 3.5], [70, 9],
      [90, 4], [110, 8], [130, 2], [160, 5], [160, -10]
    ];
    for (let i = 0; i < mPoints.length; i++) {
      mountainShape.lineTo(mPoints[i][0], mPoints[i][1]);
    }
    const mountainGeo = new THREE.ShapeGeometry(mountainShape);
    const mountainMat = new THREE.MeshBasicMaterial({
      color: 0x1b0b30,
      transparent: true,
      opacity: 0.9,
    });
    const mountains = new THREE.Mesh(mountainGeo, mountainMat);
    mountains.position.set(0, 1.2, -90);
    scene.add(mountains);

    // -------------------------------------------------------------
    // 4. TWINKLING STARS
    // -------------------------------------------------------------
    const starCount = 200;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.7 + 0.3);
      const r = 240;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      // Star tint: white, cyan, neon pink
      const rVal = Math.random();
      if (rVal > 0.6) {
        starColors[i * 3] = 0.9;
        starColors[i * 3 + 1] = 0.5;
        starColors[i * 3 + 2] = 0.8;
      } else if (rVal > 0.3) {
        starColors[i * 3] = 0.4;
        starColors[i * 3 + 1] = 0.85;
        starColors[i * 3 + 1] = 1.0;
      } else {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 1.0;
        starColors[i * 3 + 2] = 1.0;
      }
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 1.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // -------------------------------------------------------------
    // 5. WET REFLECTIVE ASPHALT ROAD & SIDEWALKS
    // -------------------------------------------------------------
    const ROAD_WIDTH = 11;
    const ROAD_LENGTH = 120;

    // Road Shader with wet specular sheen, moving dashes, and puddles
    const roadVertexShader = `
      varying vec2 vUv;
      varying vec3 vWorldPosition;
      void main() {
        vUv = uv;
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const roadFragmentShader = `
      uniform float uTime;
      uniform vec3 uLeftLightPos;
      uniform vec3 uRightLightPos;
      varying vec2 vUv;
      varying vec3 vWorldPosition;
      
      void main() {
        // Base dark wet asphalt
        vec3 asphaltColor = vec3(0.04, 0.045, 0.11);
        
        // Wet street reflection gradient
        float wetGleam = pow(smoothstep(-80.0, 10.0, vWorldPosition.z), 2.2) * 0.15;
        vec3 wetReflect = vec3(0.9, 0.25, 0.6) * wetGleam;
        
        // Center Dashed White/Neon Lane Line
        float distFromCenter = abs(vUv.x - 0.5);
        float lineMask = smoothstep(0.015, 0.008, distFromCenter);
        // Scrolling dashes along Y/Z
        float dashPattern = step(0.4, fract(vUv.y * 22.0 + uTime * 2.6));
        vec3 dashColor = vec3(1.0, 0.95, 0.8) * 1.5;
        
        // Outer Solid Edge Lines
        float leftEdge = smoothstep(0.012, 0.006, abs(vUv.x - 0.06));
        float rightEdge = smoothstep(0.012, 0.006, abs(vUv.x - 0.94));
        vec3 edgeColor = vec3(0.13, 0.83, 0.93) * 0.9;
        
        // Car Taillight Wet Reflections on Ground
        float leftTailRef = exp(-pow((vWorldPosition.x - uLeftLightPos.x) * 1.6, 2.0) - max(0.0, vWorldPosition.z - uLeftLightPos.z) * 0.45) * 1.6;
        float rightTailRef = exp(-pow((vWorldPosition.x - uRightLightPos.x) * 1.6, 2.0) - max(0.0, vWorldPosition.z - uRightLightPos.z) * 0.45) * 1.6;
        vec3 tailGlow = vec3(1.0, 0.05, 0.35) * (leftTailRef + rightTailRef);
        
        vec3 finalCol = asphaltColor + wetReflect;
        finalCol = mix(finalCol, dashColor, lineMask * dashPattern);
        finalCol = mix(finalCol, edgeColor, max(leftEdge, rightEdge));
        finalCol += tailGlow;
        
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `;

    const roadUniforms = {
      uTime: { value: 0 },
      uLeftLightPos: { value: leftTaillightPoint.position },
      uRightLightPos: { value: rightTaillightPoint.position },
    };

    const roadMat = new THREE.ShaderMaterial({
      vertexShader: roadVertexShader,
      fragmentShader: roadFragmentShader,
      uniforms: roadUniforms,
    });
    const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, ROAD_LENGTH, 1, 64);
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -ROAD_LENGTH / 2 + 10);
    scene.add(road);

    // Sidewalks (Left and Right)
    const sidewalkGeo = new THREE.BoxGeometry(4, 0.25, ROAD_LENGTH);
    const sidewalkMat = new THREE.MeshStandardMaterial({
      color: 0x141029,
      roughness: 0.7,
      metalness: 0.1,
    });
    const leftSidewalk = new THREE.Mesh(sidewalkGeo, sidewalkMat);
    leftSidewalk.position.set(-ROAD_WIDTH / 2 - 2, 0.125, -ROAD_LENGTH / 2 + 10);
    scene.add(leftSidewalk);

    const rightSidewalk = new THREE.Mesh(sidewalkGeo, sidewalkMat);
    rightSidewalk.position.set(ROAD_WIDTH / 2 + 2, 0.125, -ROAD_LENGTH / 2 + 10);
    scene.add(rightSidewalk);

    // Sidewalk Neon Curbs
    const curbGeo = new THREE.BoxGeometry(0.2, 0.28, ROAD_LENGTH);
    const leftCurbMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const leftCurb = new THREE.Mesh(curbGeo, leftCurbMat);
    leftCurb.position.set(-ROAD_WIDTH / 2 - 0.1, 0.14, -ROAD_LENGTH / 2 + 10);
    scene.add(leftCurb);

    const rightCurbMat = new THREE.MeshBasicMaterial({ color: 0xff2d8d });
    const rightCurb = new THREE.Mesh(curbGeo, rightCurbMat);
    rightCurb.position.set(ROAD_WIDTH / 2 + 0.1, 0.14, -ROAD_LENGTH / 2 + 10);
    scene.add(rightCurb);

    // -------------------------------------------------------------
    // 6. CLEAN OPEN HORIZON SCENE (Side buildings removed per design)
    // -------------------------------------------------------------

    // -------------------------------------------------------------
    // 7. CLEAN OPEN ROAD & HORIZON (Side tree/pole silhouettes removed)
    // -------------------------------------------------------------

    // -------------------------------------------------------------
    // 9. 1980s HERO WEDGE SPORTS CAR (Classic Retro Supercar)
    // -------------------------------------------------------------
    const carGroup = new THREE.Group();
    // Position the car in the right lane, cruising ahead of the camera
    carGroup.position.set(1.3, 0.0, 2.0);

    // Car Body Material: Pearlescent White/Cream with Sunset Highlights
    const carPaintMat = new THREE.MeshStandardMaterial({
      color: 0xecf0f8,
      roughness: 0.25,
      metalness: 0.65,
    });
    const carDarkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x080612,
      roughness: 0.4,
      metalness: 0.8,
    });
    const carGlassMat = new THREE.MeshStandardMaterial({
      color: 0x110b24,
      roughness: 0.1,
      metalness: 0.9,
    });

    // Lower Chassis
    const lowerBodyGeo = new THREE.BoxGeometry(1.7, 0.42, 3.8);
    const lowerBody = new THREE.Mesh(lowerBodyGeo, carPaintMat);
    lowerBody.position.set(0, 0.38, 0);
    carGroup.add(lowerBody);

    // Wedge Front Hood (Sloping Down)
    const hoodGeo = new THREE.BoxGeometry(1.65, 0.25, 1.4);
    const hood = new THREE.Mesh(hoodGeo, carPaintMat);
    hood.position.set(0, 0.36, -1.35);
    hood.rotation.x = 0.08;
    carGroup.add(hood);

    // Cabin / Roof Canopy (Wedge Greenhouse)
    const cabinGeo = new THREE.BoxGeometry(1.35, 0.48, 1.6);
    const cabin = new THREE.Mesh(cabinGeo, carGlassMat);
    cabin.position.set(0, 0.76, 0.1);
    carGroup.add(cabin);

    // Rear Engine Cover / Louvers
    const louverGeo = new THREE.BoxGeometry(1.38, 0.12, 1.1);
    const louver = new THREE.Mesh(louverGeo, carDarkTrimMat);
    louver.position.set(0, 0.62, 0.9);
    louver.rotation.x = -0.1;
    carGroup.add(louver);

    // Rear Wing / Spoiler
    const wingGeo = new THREE.BoxGeometry(1.75, 0.08, 0.4);
    const wing = new THREE.Mesh(wingGeo, carPaintMat);
    wing.position.set(0, 0.92, 1.7);
    carGroup.add(wing);

    // Wing Struts (Left & Right)
    const strutGeo = new THREE.BoxGeometry(0.08, 0.35, 0.3);
    const leftStrut = new THREE.Mesh(strutGeo, carPaintMat);
    leftStrut.position.set(-0.7, 0.72, 1.7);
    carGroup.add(leftStrut);
    const rightStrut = new THREE.Mesh(strutGeo, carPaintMat);
    rightStrut.position.set(0.7, 0.72, 1.7);
    carGroup.add(rightStrut);

    // Rear Fascia (Black Grille Panel)
    const rearGrilleGeo = new THREE.BoxGeometry(1.6, 0.32, 0.05);
    const rearGrille = new THREE.Mesh(rearGrilleGeo, carDarkTrimMat);
    rearGrille.position.set(0, 0.42, 1.91);
    carGroup.add(rearGrille);

    // Iconic Round Dual Taillights (Left & Right pairs)
    const taillightMat = new THREE.MeshBasicMaterial({
      color: 0xff0044,
    });
    const taillightGlowCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffaacc,
    });
    const tailLightGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16);
    tailLightGeo.rotateX(Math.PI / 2);

    // Left Outer & Inner Taillights
    const tl1 = new THREE.Mesh(tailLightGeo, taillightMat);
    tl1.position.set(-0.58, 0.44, 1.93);
    carGroup.add(tl1);
    const tl2 = new THREE.Mesh(tailLightGeo, taillightMat);
    tl2.position.set(-0.36, 0.44, 1.93);
    carGroup.add(tl2);

    // Right Inner & Outer Taillights
    const tl3 = new THREE.Mesh(tailLightGeo, taillightMat);
    tl3.position.set(0.36, 0.44, 1.93);
    carGroup.add(tl3);
    const tl4 = new THREE.Mesh(tailLightGeo, taillightMat);
    tl4.position.set(0.58, 0.44, 1.93);
    carGroup.add(tl4);

    // Taillight Center Hotspot Cores
    const tailCoreGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.07, 12);
    tailCoreGeo.rotateX(Math.PI / 2);
    [tl1, tl2, tl3, tl4].forEach((tl) => {
      const core = new THREE.Mesh(tailCoreGeo, taillightGlowCoreMat);
      core.position.copy(tl.position);
      core.position.z += 0.01;
      carGroup.add(core);
    });

    // License Plate (Glowing Pink/Cyan Miami Plate)
    const plateGeo = new THREE.BoxGeometry(0.38, 0.16, 0.04);
    const plateMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.set(0, 0.28, 1.92);
    carGroup.add(plate);

    // Quad Exhaust Pipes
    const exhaustGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.18, 12);
    exhaustGeo.rotateX(Math.PI / 2);
    const exhaustMat = new THREE.MeshStandardMaterial({
      color: 0x888888,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ex1 = new THREE.Mesh(exhaustGeo, exhaustMat);
    ex1.position.set(-0.25, 0.18, 1.96);
    carGroup.add(ex1);
    const ex2 = new THREE.Mesh(exhaustGeo, exhaustMat);
    ex2.position.set(-0.13, 0.18, 1.96);
    carGroup.add(ex2);
    const ex3 = new THREE.Mesh(exhaustGeo, exhaustMat);
    ex3.position.set(0.13, 0.18, 1.96);
    carGroup.add(ex3);
    const ex4 = new THREE.Mesh(exhaustGeo, exhaustMat);
    ex4.position.set(0.25, 0.18, 1.96);
    carGroup.add(ex4);

    // 4 Wheels with Deep-Dish Rims
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.26, 20);
    wheelGeo.rotateZ(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({
      color: 0x06050b,
      roughness: 0.9,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xdde5f4,
      metalness: 0.95,
      roughness: 0.1,
    });

    const wheels: THREE.Group[] = [];
    const wheelPositions = [
      [-0.85, 0.32, -1.1], // Front Left
      [0.85, 0.32, -1.1],  // Front Right
      [-0.88, 0.33, 1.1],  // Rear Left
      [0.88, 0.33, 1.1],   // Rear Right
    ];

    wheelPositions.forEach(([wx, wy, wz]) => {
      const wheelAssembly = new THREE.Group();
      wheelAssembly.position.set(wx, wy, wz);
      const tire = new THREE.Mesh(wheelGeo, tireMat);
      wheelAssembly.add(tire);
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 0.27, 16).rotateZ(Math.PI / 2),
        rimMat
      );
      wheelAssembly.add(rim);
      carGroup.add(wheelAssembly);
      wheels.push(wheelAssembly);
    });

    // Neon Pink Underglow Light Bar beneath car chassis
    const underglowGeo = new THREE.PlaneGeometry(1.6, 3.2);
    const underglowMat = new THREE.MeshBasicMaterial({
      color: 0xff0066,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const underglow = new THREE.Mesh(underglowGeo, underglowMat);
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.set(0, 0.08, 0);
    carGroup.add(underglow);

    scene.add(carGroup);

    // -------------------------------------------------------------
    // 10. DISTANT SECOND TRAFFIC CAR (Cruising Ahead in Left Lane)
    // -------------------------------------------------------------
    const trafficCar = new THREE.Group();
    trafficCar.position.set(-2.2, 0.35, -28);
    const trafficBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.5, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x140b24, roughness: 0.5 })
    );
    trafficCar.add(trafficBody);

    const trafficTailMat = new THREE.MeshBasicMaterial({ color: 0xff1144 });
    const ttl1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.12, 0.05),
      trafficTailMat
    );
    ttl1.position.set(-0.45, 0.05, 1.62);
    trafficCar.add(ttl1);
    const ttl2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.12, 0.05),
      trafficTailMat
    );
    ttl2.position.set(0.45, 0.05, 1.62);
    trafficCar.add(ttl2);
    scene.add(trafficCar);

    // -------------------------------------------------------------
    // 11. FLOATING NEON ATMOSPHERIC PARTICLES / DUST
    // -------------------------------------------------------------
    const particleCount = 80;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = Math.random() * 5 + 0.2;
      particlePositions[i * 3 + 2] = Math.random() * 40 - 20;
    }
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xff77cc,
      size: 0.18,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // -------------------------------------------------------------
    // 12. MOUSE & TOUCH INTERACTION PARALLAX
    // -------------------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = camera.position.x;
    let targetCameraY = camera.position.y;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseX = normX;
      mouseY = normY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      const mobileView = width < 768;
      camera.fov = mobileView ? 58 : 48;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // -------------------------------------------------------------
    // 13. ANIMATION LOOP
    // -------------------------------------------------------------
    const clock = new THREE.Clock();
    const forwardSpeed = 16.0; // Simulated forward speed of city scenery

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // 1. Update Road Shader Time Uniform
      roadUniforms.uTime.value = elapsedTime;

      // 2. Parallax Camera with smooth damping
      targetCameraX = 0.6 + mouseX * 0.45;
      targetCameraY = 2.2 + mouseY * 0.25;
      camera.position.x += (targetCameraX - camera.position.x) * 0.05;
      camera.position.y += (targetCameraY - camera.position.y) * 0.05;
      camera.lookAt(
        mouseX * 0.5,
        1.6 + mouseY * 0.3,
        -18
      );

      // 3. Car Engine Idle rumble & subtle suspension sway
      const idleRumble = Math.sin(elapsedTime * 28) * 0.004;
      const roadBob = Math.sin(elapsedTime * 8) * 0.008;
      carGroup.position.y = idleRumble + roadBob;
      carGroup.rotation.z = Math.sin(elapsedTime * 4) * 0.003 - mouseX * 0.02;
      carGroup.rotation.x = Math.sin(elapsedTime * 12) * 0.002;

      // Update Taillight point light positions
      leftTaillightPoint.position.set(
        carGroup.position.x - 0.45,
        0.75 + carGroup.position.y,
        carGroup.position.z + 0.1
      );
      rightTaillightPoint.position.set(
        carGroup.position.x + 0.45,
        0.75 + carGroup.position.y,
        carGroup.position.z + 0.1
      );

      // Wheel rotation
      wheels.forEach((w) => {
        w.rotation.x -= forwardSpeed * delta * 0.8;
      });

      // 4. Distant Traffic Car subtle cruise animation
      trafficCar.position.z += Math.sin(elapsedTime * 0.8) * 0.02;
      trafficCar.position.x = -2.2 + Math.sin(elapsedTime * 0.4) * 0.15;







      // 9. Floating Particle Float
      const pPos = particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let z = pPos.getZ(i) + forwardSpeed * delta * 0.4;
        let y = pPos.getY(i) + Math.sin(elapsedTime + i) * 0.003;
        if (z > 8) z = -30;
        pPos.setZ(i, z);
        pPos.setY(i, y);
      }
      pPos.needsUpdate = true;

      // 10. Distant Star Twinkle
      starMat.opacity = 0.75 + Math.sin(elapsedTime * 3) * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // -------------------------------------------------------------
    // CLEANUP
    // -------------------------------------------------------------
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="w-full h-full" />

      {/* Atmospheric Horizon Gradient & Vignette Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080b24]/40 via-transparent to-[#080b24]/85 pointer-events-none" />

      {/* Fallback for devices without WebGL */}
      {!hasWebGL && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#080b24] via-[#211044] to-[#080b24] flex items-center justify-center">
          <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-[#ff2d8d] to-[#22d3ee] blur-3xl opacity-30 animate-pulse" />
        </div>
      )}
    </div>
  );
}
