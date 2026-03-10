import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function StarBackground() {

  const mountRef = useRef(null);

  useEffect(() => {

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#041c3c"); // blue sky

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    mountRef.current.appendChild(renderer.domElement);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1500;
    const positions = [];

    for (let i = 0; i < starCount; i++) {

      positions.push(
        (Math.random() - 0.5) * 2000,
        (Math.random() - 0.5) * 2000,
        (Math.random() - 0.5) * 2000
      );

    }

    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      color: "#ffffff",
      size: 1.2
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    camera.position.z = 5;

    const animate = () => {

      stars.rotation.y += 0.0004;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);

    };

    animate();

    // handle resize
    const handleResize = () => {

      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

    };

    window.addEventListener("resize", handleResize);

    // cleanup (important for React hot reload)
    return () => {

      window.removeEventListener("resize", handleResize);

      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }

      renderer.dispose();

    };

  }, []);

  return <div ref={mountRef}></div>;
}