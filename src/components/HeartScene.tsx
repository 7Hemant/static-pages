"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeartScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.35);
    heartShape.bezierCurveTo(0, 0.35, -0.5, 0.9, -1.05, 0.5);
    heartShape.bezierCurveTo(-1.8, -0.12, -0.65, -1.05, 0, -1.48);
    heartShape.bezierCurveTo(0.65, -1.05, 1.8, -0.12, 1.05, 0.5);
    heartShape.bezierCurveTo(0.5, 0.9, 0, 0.35, 0, 0.35);

    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.11,
      bevelThickness: 0.12,
      curveSegments: 28,
    });
    heartGeometry.center();

    const heartMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe95e72,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
    });
    const heart = new THREE.Mesh(heartGeometry, heartMaterial);
    heart.rotation.x = -0.1;

    const heartGroup = new THREE.Group();
    heartGroup.add(heart);
    scene.add(heartGroup);

    scene.add(new THREE.AmbientLight(0xffffff, 2));
    const keyLight = new THREE.PointLight(0xffe2ce, 32, 20);
    keyLight.position.set(-2, 3, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xff7191, 26, 18);
    rimLight.position.set(3, -2, 2);
    scene.add(rimLight);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.009, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xd59679, transparent: true, opacity: 0.54 }),
    );
    ring.rotation.set(0.95, 0.2, -0.22);
    ring.scale.set(1, 0.72, 1);
    scene.add(ring);

    const particleCount = 95;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const index = i * 3;
      positions[index] = (Math.random() - 0.5) * 5.2;
      positions[index + 1] = (Math.random() - 0.5) * 4.2;
      positions[index + 2] = (Math.random() - 0.5) * 1.4 - 0.8;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({
        color: 0xd49a78,
        size: 0.025,
        transparent: true,
        opacity: 0.75,
        sizeAttenuation: true,
      }),
    );
    scene.add(particles);

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.position.z = width < 400 ? 6.5 : 6;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let targetX = 0;
    let targetY = 0;
    let pulseUntil = 0;
    let spin = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = (time: number) => {
      heartGroup.rotation.x += (targetX - heartGroup.rotation.x) * 0.035;
      heartGroup.rotation.y += (targetY + spin - heartGroup.rotation.y) * 0.035;
      ring.rotation.z = -0.22 + Math.sin(time * 0.00025) * 0.05;
      particles.rotation.z = Math.sin(time * 0.00012) * 0.025;

      const pulse = time < pulseUntil ? 1 + Math.sin(time * 0.018) * 0.09 : 1;
      heartGroup.scale.setScalar(pulse);
      renderer.render(scene, camera);
      if (!reducedMotion) frameId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.55;
      targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -0.35;
    };
    const celebrate = () => {
      pulseUntil = performance.now() + 800;
      spin += Math.PI * 2;
      if (reducedMotion) render(performance.now());
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", celebrate);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", celebrate);
      resizeObserver.disconnect();
      heartGeometry.dispose();
      heartMaterial.dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      particlesGeometry.dispose();
      (particles.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      className="heart-scene"
      ref={containerRef}
      role="img"
      aria-label="A shiny, floating pink 3D heart surrounded by sparkling lights. Move your pointer or tap to make it spin."
    />
  );
}
