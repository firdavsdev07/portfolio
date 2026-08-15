import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import { useEffect, useRef, useState, Suspense, useMemo } from "react";
import * as THREE from "three";

// ─── Custom hook to track scroll progress (0 to 1) and scroll speed ───
function useScrollInfo() {
  const [scrollInfo, setScrollInfo] = useState({ progress: 0, speed: 0 });
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const handleScroll = () => {
      const now = Date.now();
      const currentScrollY = window.scrollY;
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = totalHeight > 0 ? currentScrollY / totalHeight : 0;

      const timeDiff = now - lastTime.current;
      const scrollDiff = Math.abs(currentScrollY - lastScrollY.current);
      const speed = timeDiff > 0 ? scrollDiff / timeDiff : 0;

      setScrollInfo({ progress, speed });

      lastScrollY.current = currentScrollY;
      lastTime.current = now;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrollInfo;
}

// ─── Helper: interpolate values based on scroll progress ───
function interpolateScroll(t, points) {
  if (t <= points[0].stop) return points[0].val;
  if (t >= points[points.length - 1].stop) return points[points.length - 1].val;

  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    if (t >= p1.stop && t <= p2.stop) {
      const localT = (t - p1.stop) / (p2.stop - p1.stop);
      if (Array.isArray(p1.val)) {
        return p1.val.map(
          (start, idx) => start + (p2.val[idx] - start) * localT
        );
      } else {
        return p1.val + (p2.val - p1.val) * localT;
      }
    }
  }
  return points[0].val;
}

// ═══════════════════════════════════════════════════════════════════
// 1. SUN — Molten distorted surface + multi-layer corona (No lines)
// ═══════════════════════════════════════════════════════════════════
function Sun({ scrollProgress, isMobile }) {
  const sunRef = useRef();
  const corona1Ref = useRef();
  const corona2Ref = useRef();
  const corona3Ref = useRef();
  const glowRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    if (!sunRef.current) return;
    const time = state.clock.getElapsedTime();

    // Pulsing emissive intensity (dramatic)
    const pulse = 2.0 + Math.sin(time * 2.5) * 0.8 + Math.sin(time * 4.0) * 0.2;
    if (sunRef.current.material) {
      sunRef.current.material.emissiveIntensity = pulse;
    }

    // Corona layers — each pulses at different speed and phase
    if (corona1Ref.current) {
      const p = 1.0 + Math.sin(time * 1.8) * 0.08;
      corona1Ref.current.scale.setScalar(p);
      corona1Ref.current.material.opacity = 0.16 + Math.sin(time * 3.0) * 0.06;
      corona1Ref.current.rotation.z = time * 0.05;
    }
    if (corona2Ref.current) {
      const p = 1.0 + Math.sin(time * 1.3 + 1.0) * 0.1;
      corona2Ref.current.scale.setScalar(p);
      corona2Ref.current.material.opacity = 0.09 + Math.sin(time * 2.2 + 0.5) * 0.04;
      corona2Ref.current.rotation.z = -time * 0.03;
    }
    if (corona3Ref.current) {
      const p = 1.0 + Math.sin(time * 0.9 + 2.0) * 0.06;
      corona3Ref.current.scale.setScalar(p);
      corona3Ref.current.material.opacity = 0.05 + Math.sin(time * 1.5 + 1.5) * 0.02;
    }

    // Outer glow — big atmospheric halo
    if (glowRef.current) {
      const gp = 1.0 + Math.sin(time * 0.8 + 0.5) * 0.04;
      glowRef.current.scale.setScalar(gp);
      glowRef.current.material.opacity = 0.03 + Math.sin(time * 1.2) * 0.015;
    }

    // Pulsing point light intensity
    if (lightRef.current) {
      lightRef.current.intensity = 2.5 + Math.sin(time * 2.0) * 1.0;
    }

    // Scroll-based position
    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [-1.5, 1.8, -4] : [-5.5, 3.2, -6.0] },
      { stop: 0.33, val: isMobile ? [-2.0, 1.5, -4] : [-6.0, 2.5, -5.0] },
      { stop: 0.66, val: isMobile ? [-1.8, 2.0, -5] : [-4.5, 3.5, -7.0] },
      { stop: 1.0, val: isMobile ? [-1.2, 1.2, -3] : [-3.5, 2.0, -5.0] },
    ]);

    const targetScale = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? 0.8 : 1.0 },
      { stop: 0.33, val: isMobile ? 0.7 : 0.9 },
      { stop: 0.66, val: isMobile ? 0.75 : 0.95 },
      { stop: 1.0, val: isMobile ? 0.85 : 1.1 },
    ]);

    const group = sunRef.current.parent;
    if (!isMobile) {
      const targetParallaxX = targetPos[0] + state.pointer.x * 0.4;
      const targetParallaxY = targetPos[1] + state.pointer.y * 0.3;
      group.position.x = THREE.MathUtils.lerp(group.position.x, targetParallaxX, 0.05);
      group.position.y = THREE.MathUtils.lerp(group.position.y, targetParallaxY, 0.05);
      
      // Gentle tilt based on mouse pointer
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, state.pointer.y * 0.1, 0.05);
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, state.pointer.x * 0.1, 0.05);
    } else {
      group.position.x = THREE.MathUtils.lerp(group.position.x, targetPos[0], 0.05);
      group.position.y = THREE.MathUtils.lerp(group.position.y, targetPos[1], 0.05);
    }
    
    group.position.z = THREE.MathUtils.lerp(group.position.z, targetPos[2], 0.05);
    const s = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.05);
    group.scale.setScalar(s);

    // Slow continuous rotation
    sunRef.current.rotation.y += 0.002;
  });

  return (
    <group>
      {/* Core sun — distorted molten surface */}
      <Sphere ref={sunRef} args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#FDB813"
          emissive="#FF6B00"
          emissiveIntensity={2.0}
          roughness={0.4}
          metalness={0.1}
          distort={0.15}
          speed={2.0}
        />
      </Sphere>

      {/* Corona layer 1 — hot inner atmosphere */}
      {!isMobile && (
        <Sphere ref={corona1Ref} args={[1.45, 16, 16]}>
          <meshBasicMaterial
            color="#FF6B00"
            transparent
            opacity={0.15}
            side={THREE.BackSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Sphere>
      )}

      {/* Corona layer 2 — warm mid-atmosphere */}
      {!isMobile && (
        <Sphere ref={corona2Ref} args={[1.7, 16, 16]}>
          <meshBasicMaterial
            color="#FF8C00"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Sphere>
      )}

      {/* Corona layer 3 — cooler outer atmosphere */}
      <Sphere ref={corona3Ref} args={[2.0, 16, 16]}>
        <meshBasicMaterial
          color="#FFB347"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Outer diffuse glow */}
      {!isMobile && (
        <Sphere ref={glowRef} args={[2.7, 16, 16]}>
          <meshBasicMaterial
            color="#FFA500"
            transparent
            opacity={0.03}
            side={THREE.BackSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Sphere>
      )}

      {/* Sun point light */}
      <pointLight ref={lightRef} color="#FF8C00" intensity={2.5} distance={25} decay={2} />
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 2. MERCURY — Small grey rocky planet
// ═══════════════════════════════════════════════════════════════════
// Position closer to sun
function Mercury({ scrollProgress, isMobile }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();

    ref.current.rotation.y += 0.008;

    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [-0.6, 1.2, -3.5] : [-3.6, 2.0, -4.5] },
      { stop: 0.33, val: isMobile ? [-1.2, 0.8, -3.5] : [-4.2, 1.2, -3.8] },
      { stop: 0.66, val: isMobile ? [-1.0, 1.2, -4] : [-2.8, 1.8, -4.8] },
      { stop: 1.0, val: isMobile ? [-0.6, 0.8, -2.5] : [-2.0, 1.1, -3.2] },
    ]);

    const driftX = Math.sin(time * 0.8) * 0.05;
    const driftY = Math.cos(time * 0.8) * 0.05;

    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetPos[0] + driftX, 0.06);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetPos[1] + driftY, 0.06);
    ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, targetPos[2], 0.06);
    
    const targetScale = isMobile ? 0.1 : 0.15;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.06));
  });

  return (
    <Sphere ref={ref} args={[1, 16, 16]}>
      <meshStandardMaterial
        color="#8E8E93"
        roughness={0.9}
        metalness={0.1}
      />
    </Sphere>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 3. VENUS — Dense amber/yellow hot planet
// ═══════════════════════════════════════════════════════════════════
function Venus({ scrollProgress, isMobile }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();

    ref.current.rotation.y -= 0.003;

    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [0.4, 1.1, -3] : [-1.8, 2.3, -4.0] },
      { stop: 0.33, val: isMobile ? [-0.4, 0.6, -3] : [-2.6, 0.3, -3.2] },
      { stop: 0.66, val: isMobile ? [0.2, 1.0, -3.5] : [-0.2, 1.6, -4.2] },
      { stop: 1.0, val: isMobile ? [-0.2, 0.5, -2.5] : [-1.0, 0.7, -2.8] },
    ]);

    const driftX = Math.cos(time * 0.5) * 0.08;
    const driftY = Math.sin(time * 0.5) * 0.08;

    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetPos[0] + driftX, 0.05);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetPos[1] + driftY, 0.05);
    ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, targetPos[2], 0.05);

    const targetScale = isMobile ? 0.18 : 0.28;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.05));
  });

  return (
    <Sphere ref={ref} args={[1, 32, 32]}>
      <meshStandardMaterial
        color="#E39B5D"
        roughness={0.7}
        metalness={0.1}
        emissive="#5C3B1E"
        emissiveIntensity={0.2}
      />
    </Sphere>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 4. MARS — Reddish-brown planet, slowly rotating
// ═══════════════════════════════════════════════════════════════════
function Mars({ scrollProgress, isMobile }) {
  const marsRef = useRef();

  useFrame((state) => {
    if (!marsRef.current) return;
    const time = state.clock.getElapsedTime();

    marsRef.current.rotation.y += 0.005;

    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [1.2, -0.8, -2] : [1.0, 1.8, -3.5] },
      { stop: 0.33, val: isMobile ? [0.8, -1.2, -2] : [0.2, 1.0, -2.5] },
      { stop: 0.66, val: isMobile ? [1.0, -0.5, -2.5] : [-2.2, -0.8, -2.5] },
      { stop: 1.0, val: isMobile ? [0.5, -1.0, -1.5] : [1.2, 0.6, -1.5] },
    ]);

    const targetScale = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? 0.28 : 0.4 },
      { stop: 0.33, val: isMobile ? 0.25 : 0.35 },
      { stop: 0.66, val: isMobile ? 0.22 : 0.32 },
      { stop: 1.0, val: isMobile ? 0.3 : 0.45 },
    ]);

    const driftX = Math.sin(time * 0.3) * 0.15;
    const driftY = Math.cos(time * 0.4) * 0.1;

    marsRef.current.position.x = THREE.MathUtils.lerp(marsRef.current.position.x, targetPos[0] + driftX, 0.06);
    marsRef.current.position.y = THREE.MathUtils.lerp(marsRef.current.position.y, targetPos[1] + driftY, 0.06);
    marsRef.current.position.z = THREE.MathUtils.lerp(marsRef.current.position.z, targetPos[2], 0.06);
    
    const s = THREE.MathUtils.lerp(marsRef.current.scale.x, targetScale, 0.06);
    marsRef.current.scale.setScalar(s);

    if (!isMobile) {
      marsRef.current.position.x += state.pointer.x * 0.1;
      marsRef.current.position.y += state.pointer.y * 0.06;
    }
  });

  return (
    <Sphere ref={marsRef} args={[1, 32, 32]}>
      <meshStandardMaterial
        color="#c1440e"
        roughness={0.8}
        metalness={0.15}
        emissive="#3d1200"
        emissiveIntensity={0.15}
      />
    </Sphere>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 5. JUPITER — Giant orange/beige striped planet
// ═══════════════════════════════════════════════════════════════════
function Jupiter({ scrollProgress, isMobile }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();

    ref.current.rotation.y += 0.002;

    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [1.5, 0.4, -3.5] : [5.5, -0.5, -5.0] },
      { stop: 0.33, val: isMobile ? [1.4, -0.2, -3] : [3.8, -1.2, -3.5] },
      { stop: 0.66, val: isMobile ? [1.2, 0.3, -4] : [1.2, -2.2, -4.5] },
      { stop: 1.0, val: isMobile ? [1.1, -0.3, -2.5] : [3.6, -1.0, -3.2] },
    ]);

    const driftX = Math.sin(time * 0.2) * 0.12;
    const driftY = Math.cos(time * 0.15) * 0.08;

    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetPos[0] + driftX, 0.05);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetPos[1] + driftY, 0.05);
    ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, targetPos[2], 0.05);

    const targetScale = isMobile ? 0.48 : 0.8;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.05));
  });

  return (
    <Sphere ref={ref} args={[1, 48, 48]}>
      <MeshDistortMaterial
        color="#D4A373"
        roughness={0.6}
        metalness={0.1}
        distort={0.06}
        speed={1.0}
        emissive="#3E2723"
        emissiveIntensity={0.25}
      />
    </Sphere>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 6. SATURN — Ring planet
// ═══════════════════════════════════════════════════════════════════
function SaturnPlanet({ scrollProgress, isMobile }) {
  const groupRef = useRef();
  const planetRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [-0.8, 1.0, -3] : [3.8, -2.2, -4.0] },
      { stop: 0.33, val: isMobile ? [-1.0, 0.5, -3] : [-3.8, -2.0, -3.5] },
      { stop: 0.66, val: isMobile ? [-0.5, 0.8, -3.5] : [3.6, -0.2, -4.5] },
      { stop: 1.0, val: isMobile ? [-0.7, 0.3, -2.5] : [-2.5, -0.2, -3.0] },
    ]);

    const targetScale = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? 0.35 : 0.55 },
      { stop: 0.33, val: isMobile ? 0.3 : 0.5 },
      { stop: 0.66, val: isMobile ? 0.32 : 0.52 },
      { stop: 1.0, val: isMobile ? 0.38 : 0.6 },
    ]);

    const driftX = Math.cos(time * 0.25) * 0.1;
    const driftY = Math.sin(time * 0.35) * 0.08;

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPos[0] + driftX, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPos[1] + driftY, 0.05);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetPos[2], 0.05);

    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05);
    groupRef.current.scale.setScalar(s);

    if (planetRef.current) {
      planetRef.current.rotation.y += 0.004;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = 0.3;
      ringRef.current.rotation.x = -1.2;
      ringRef.current.rotation.y += 0.001;
    }

    if (!isMobile) {
      groupRef.current.position.x += state.pointer.x * 0.12;
      groupRef.current.position.y += state.pointer.y * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere ref={planetRef} args={[1, 48, 48]}>
        <meshStandardMaterial
          color="#6B5B95"
          roughness={0.6}
          metalness={0.2}
          emissive="#2d1f54"
          emissiveIntensity={0.2}
        />
      </Sphere>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.8, 0.15, 2, 80]} />
        <meshStandardMaterial
          color="#9DB4C0"
          roughness={0.4}
          metalness={0.3}
          transparent
          opacity={0.7}
          emissive="#4a6670"
          emissiveIntensity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[-1.2, 0, 0.3]}>
        <torusGeometry args={[1.5, 0.08, 2, 80]} />
        <meshStandardMaterial
          color="#B8D4E3"
          roughness={0.5}
          metalness={0.2}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 7. NEPTUNE — Deep blue/cyan gas planet
// ═══════════════════════════════════════════════════════════════════
function Neptune({ scrollProgress, isMobile }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();

    ref.current.rotation.y += 0.003;

    const targetPos = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: isMobile ? [-1.3, -1.2, -4] : [-4.5, -2.8, -5.0] },
      { stop: 0.33, val: isMobile ? [1.1, 1.4, -3.5] : [4.8, 2.2, -4.5] },
      { stop: 0.66, val: isMobile ? [-1.3, -0.6, -3] : [-3.5, -1.2, -3.5] },
      { stop: 1.0, val: isMobile ? [-0.9, -1.1, -2] : [-3.0, -1.8, -3.0] },
    ]);

    const driftX = Math.cos(time * 0.18) * 0.15;
    const driftY = Math.sin(time * 0.22) * 0.1;

    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetPos[0] + driftX, 0.06);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetPos[1] + driftY, 0.06);
    ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, targetPos[2], 0.06);

    const targetScale = isMobile ? 0.32 : 0.5;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.06));
  });

  return (
    <Sphere ref={ref} args={[1, 32, 32]}>
      <meshStandardMaterial
        color="#274690"
        roughness={0.5}
        metalness={0.1}
        emissive="#0B1D3A"
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 8. ASTEROID BELT — Rocks scattered in a loose ring
// ═══════════════════════════════════════════════════════════════════
function AsteroidBelt({ scrollProgress }) {
  const beltRef = useRef();

  const asteroids = useMemo(() => {
    const items = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const radius = 3.5 + (Math.random() - 0.5) * 1.2;
      const y = (Math.random() - 0.5) * 0.6;
      const scale = 0.04 + Math.random() * 0.08;
      const rotSpeed = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.03,
        z: (Math.random() - 0.5) * 0.015,
      };
      const detail = Math.floor(Math.random() * 2);
      items.push({ angle, radius, y, scale, rotSpeed, detail });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!beltRef.current) return;
    beltRef.current.rotation.y += 0.0015;

    const tilt = interpolateScroll(scrollProgress, [
      { stop: 0.0, val: 0.2 },
      { stop: 0.5, val: 0.4 },
      { stop: 1.0, val: 0.1 },
    ]);
    beltRef.current.rotation.x = THREE.MathUtils.lerp(
      beltRef.current.rotation.x,
      tilt,
      0.03
    );

    beltRef.current.children.forEach((child, idx) => {
      if (asteroids[idx]) {
        child.rotation.x += asteroids[idx].rotSpeed.x;
        child.rotation.y += asteroids[idx].rotSpeed.y;
        child.rotation.z += asteroids[idx].rotSpeed.z;
      }
    });
  });

  return (
    <group ref={beltRef} position={[0, 0, -5]}>
      {asteroids.map((ast, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(ast.angle) * ast.radius,
            ast.y,
            Math.sin(ast.angle) * ast.radius,
          ]}
          scale={ast.scale}
        >
          <icosahedronGeometry args={[1, ast.detail]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#8B7355" : i % 3 === 1 ? "#6B6B6B" : "#A0927D"}
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 9. COSMIC PARTICLES — Drifting warm points (Warp speed on scroll)
// ═══════════════════════════════════════════════════════════════════
function CosmicParticles({ scrollSpeed, scrollProgress, isMobile }) {
  const pointsRef = useRef();
  const particleCount = isMobile ? 120 : 500;

  const { positions, colors, baseSpeeds } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);

    const warmColors = [
      new THREE.Color("#FF6B35"),
      new THREE.Color("#F7931E"),
      new THREE.Color("#FFAA33"),
      new THREE.Color("#E84545"),
      new THREE.Color("#FFD166"),
      new THREE.Color("#FF8C42"),
      new THREE.Color("#C75B39"),
    ];

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 2;

      const color = warmColors[Math.floor(Math.random() * warmColors.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      spd[i] = 0.005 + Math.random() * 0.015;
    }
    return { positions: pos, colors: col, baseSpeeds: spd };
  }, []);

  const currentSpeed = useRef(0.01);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const targetSpeed = 1.0 + scrollSpeed * 8.0;
    currentSpeed.current = THREE.MathUtils.lerp(
      currentSpeed.current,
      targetSpeed,
      0.08
    );

    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array;

    for (let i = 0; i < particleCount; i++) {
      const zIdx = i * 3 + 2;
      array[zIdx] += baseSpeeds[i] * currentSpeed.current;

      if (array[zIdx] > 8) {
        array[zIdx] = -14 - Math.random() * 6;
        array[i * 3] = (Math.random() - 0.5) * 24;
        array[i * 3 + 1] = (Math.random() - 0.5) * 24;
      }
    }
    posAttr.needsUpdate = true;

    pointsRef.current.rotation.z =
      state.clock.getElapsedTime() * 0.003;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        vertexColors
      />
    </points>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 10. BACKGROUND NEBULA
// ═══════════════════════════════════════════════════════════════════
function CosmicNebula() {
  const nebulaRef = useRef();

  useFrame((state) => {
    if (!nebulaRef.current) return;
    nebulaRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    nebulaRef.current.rotation.z = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <Sphere ref={nebulaRef} args={[5, 32, 32]} position={[0, 0, -8]}>
      <MeshDistortMaterial
        distort={0.3}
        speed={0.8}
        color="#0a0a2e"
        roughness={1}
        metalness={0}
        transparent
        opacity={0.1}
        wireframe
      />
    </Sphere>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN SCENE3D COMPONENT
// ═══════════════════════════════════════════════════════════════════
export default function Scene3D() {
  const { progress, speed } = useScrollInfo();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.35} color="#FFF5E1" />

        <directionalLight
          position={[-8, 5, 3]}
          intensity={1.5}
          color="#FF8C00"
        />

        <directionalLight
          position={[8, -3, -5]}
          intensity={0.6}
          color="#4A90D9"
        />

        <pointLight
          position={[0, 3, 2]}
          intensity={0.8}
          color="#FFAA33"
          distance={15}
          decay={2}
        />

        <Suspense fallback={null}>
          <CosmicParticles scrollSpeed={speed} scrollProgress={progress} isMobile={isMobile} />
          <CosmicNebula />

          {/* The Sun (No lines, clean glow) */}
          <Sun scrollProgress={progress} isMobile={isMobile} />

          {/* Inner Planets (Omitted on mobile for performance/clutter) */}
          {!isMobile && <Mercury scrollProgress={progress} isMobile={isMobile} />}
          {!isMobile && <Venus scrollProgress={progress} isMobile={isMobile} />}
          <Mars scrollProgress={progress} isMobile={isMobile} />

          {/* Outer Planets */}
          {!isMobile && <Jupiter scrollProgress={progress} isMobile={isMobile} />}
          <SaturnPlanet scrollProgress={progress} isMobile={isMobile} />
          {!isMobile && <Neptune scrollProgress={progress} isMobile={isMobile} />}

          {/* Asteroid belt (Omitted on mobile) */}
          {!isMobile && <AsteroidBelt scrollProgress={progress} />}
        </Suspense>
      </Canvas>
    </div>
  );
}
