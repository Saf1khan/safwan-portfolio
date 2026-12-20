"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Interactive 3D Robot Character with Global Mouse-Tracking Eyes & Head Rotation
export default function FooterRobot() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = 450;
    const height = 450;

    // Explicit attributes to prevent 0x0 initialization error
    canvas.width = width;
    canvas.height = height;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6.2;

    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Robot Character Group
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);

    // 1. Robot Head (Glossy white/silver metallic sphere)
    const headGeo = new THREE.SphereGeometry(2.0, 64, 64);
    const headMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f0f0f0"),
      roughness: 0.15,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
    });
    const head = new THREE.Mesh(headGeo, headMat);
    robotGroup.add(head);

    // 2. Dark Curved Face Visor
    const visorGeo = new THREE.SphereGeometry(2.02, 48, 48, 0, Math.PI * 2, Math.PI * 0.32, Math.PI * 0.36);
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#121212"),
      roughness: 0.1,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    robotGroup.add(visor);

    // 3. Expressive Glowing Eyes Group (Cyan / Lime)
    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, 0, 1.88);
    robotGroup.add(eyesGroup);

    const eyeGeo = new THREE.CapsuleGeometry(0.18, 0.42, 16, 16);
    const eyeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D4F534"),
      emissive: new THREE.Color("#D4F534"),
      emissiveIntensity: 3.5,
      roughness: 0.1,
      metalness: 0.2,
    });

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.55, 0.05, 0);
    eyesGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.55, 0.05, 0);
    eyesGroup.add(rightEye);

    // 4. Robot Ears / Side Audio Pods
    const earGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.3, 32);
    const earMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#222222"),
      roughness: 0.3,
      metalness: 0.8,
    });

    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-2.0, 0, 0);
    robotGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(2.0, 0, 0);
    robotGroup.add(rightEar);

    // 5. Orbiting Neon Halo Ring
    const haloGeo = new THREE.TorusGeometry(2.6, 0.02, 16, 100);
    const haloMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D4F534"),
      emissive: new THREE.Color("#D4F534"),
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.8,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 3;
    robotGroup.add(halo);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#D4F534", 2.6);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#ffffff", 1.8);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const eyeGlowPoint = new THREE.PointLight("#D4F534", 1.5, 6);
    eyeGlowPoint.position.set(0, 0, 2.5);
    robotGroup.add(eyeGlowPoint);

    let animationFrameId: number;
    let mouseX = 0;
    let mouseY = 0;
    let targetHeadRotX = 0;
    let targetHeadRotY = 0;
    let targetEyeX = 0;
    let targetEyeY = 0;

    // Global events-target mouse tracking across the entire viewport
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

      // Head turns gently towards cursor
      targetHeadRotY = mouseX * 0.45;
      targetHeadRotX = -mouseY * 0.35;

      // Eyes look intensely at the cursor on the visor
      targetEyeX = mouseX * 0.35;
      targetEyeY = mouseY * 0.25;
    };

    const startTime = performance.now();
    let nextBlink = 3.0;
    let isBlinking = false;
    let blinkProgress = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) / 1000;

      // Weightless floating levitation
      const floatY = Math.sin(elapsedTime * 1.8) * 0.12;
      robotGroup.position.y = floatY;
      halo.rotation.z -= 0.006;

      // Smooth cursor-tracking lerp for head rotation
      robotGroup.rotation.x += (targetHeadRotX - robotGroup.rotation.x) * 0.06;
      robotGroup.rotation.y += (targetHeadRotY - robotGroup.rotation.y) * 0.06;

      // Smooth cursor-tracking lerp for eyes
      eyesGroup.position.x += (targetEyeX - eyesGroup.position.x) * 0.08;
      eyesGroup.position.y += (targetEyeY - eyesGroup.position.y) * 0.08;

      // Eye blinking mechanism
      if (elapsedTime > nextBlink && !isBlinking) {
        isBlinking = true;
        blinkProgress = 0;
      }

      if (isBlinking) {
        blinkProgress += 0.12;
        const scaleY = Math.max(0.08, Math.abs(Math.cos(blinkProgress * Math.PI)));
        leftEye.scale.y = scaleY;
        rightEye.scale.y = scaleY;

        if (blinkProgress >= 1) {
          isBlinking = false;
          leftEye.scale.y = 1;
          rightEye.scale.y = 1;
          nextBlink = elapsedTime + 3.0 + Math.random() * 2.5;
        }
      }

      renderer.render(scene, camera);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      if (entry.isIntersecting) {
        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        animate();
      }
    });
    visibility.observe(canvas);

    return () => {
      visibility.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      headGeo.dispose();
      headMat.dispose();
      visorGeo.dispose();
      visorMat.dispose();
      eyeGeo.dispose();
      eyeMat.dispose();
      earGeo.dispose();
      earMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      id="cursor-viewer"
      ref={canvasRef}
      width={450}
      height={450}
      className="block h-full w-full"
    />
  );
}
