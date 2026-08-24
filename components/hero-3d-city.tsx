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
    // Position camera above the road, looking down the open street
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
        
        vec3 finalCol = asphaltColor + wetReflect;
        finalCol = mix(finalCol, dashColor, lineMask * dashPattern);
        finalCol = mix(finalCol, edgeColor, max(leftEdge, rightEdge));
        
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `;

    const roadUniforms = {
      uTime: { value: 0 },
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
