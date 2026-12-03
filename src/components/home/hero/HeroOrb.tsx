"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroOrb() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.z = 5.1;

    const sculpture = new THREE.Group();
    sculpture.position.set(0, 0, 0);
    scene.add(sculpture);

    scene.add(new THREE.HemisphereLight(0x22d3ee, 0x020617, 2.8));
    const keyLight = new THREE.DirectionalLight(0x34d399, 4.5);
    keyLight.position.set(-3, 4, 6);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x06b6d4, 3.8, 15);
    cyanRim.position.set(3.5, -2.5, 3);
    scene.add(cyanRim);

    const emeraldRim = new THREE.PointLight(0x10b981, 3.2, 15);
    emeraldRim.position.set(-3.5, 2.5, 2);
    scene.add(emeraldRim);

    // Sculptural Metallic Torus Knot
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      metalness: 0.85,
      roughness: 0.18,
      emissive: 0x047857,
      emissiveIntensity: 0.65,
    });
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.95, 0.032, 180, 12, 2, 3),
      knotMaterial,
    );
    sculpture.add(knot);

    // Outer Geodesic Wireframe Sphere
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const wireframe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 1),
      wireframeMaterial,
    );
    wireframe.rotation.set(0.35, 0.25, 0.4);
    sculpture.add(wireframe);

    // Primary Gyroscope Ring
    const orbitMaterial1 = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.5,
    });
    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.012, 10, 140),
      orbitMaterial1,
    );
    orbit1.rotation.set(1.05, 0.35, -0.45);
    sculpture.add(orbit1);

    // Secondary Counter-Tilted Gyroscope Ring
    const orbitMaterial2 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.35,
    });
    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.008, 10, 140),
      orbitMaterial2,
    );
    orbit2.rotation.set(-0.85, 0.55, 0.4);
    sculpture.add(orbit2);

    // Ambient Floating Particle Field
    const particleCount = 65;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.25 + (i % 5) * 0.14;
      const theta = (i / particleCount) * Math.PI * 2;
      const phi = Math.acos(2 * ((i * 0.61803398875) % 1) - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x6ee7b7,
      size: 0.04,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    sculpture.add(particles);

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    });
    resizeObserver.observe(mount);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animationFrame = 0;
    const render = () => {
      knot.rotation.x += 0.003;
      knot.rotation.y += 0.0045;
      wireframe.rotation.y -= 0.0022;
      wireframe.rotation.x += 0.0012;
      orbit1.rotation.z += 0.0025;
      orbit2.rotation.z -= 0.002;
      particles.rotation.y += 0.0015;
      renderer.render(scene, camera);
      if (!reduceMotion) {
        animationFrame = window.requestAnimationFrame(render);
      }
    };
    render();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      knot.geometry.dispose();
      knotMaterial.dispose();
      wireframe.geometry.dispose();
      wireframeMaterial.dispose();
      orbit1.geometry.dispose();
      orbitMaterial1.dispose();
      orbit2.geometry.dispose();
      orbitMaterial2.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    />
  );
}
