'use client';

import React, { useEffect, useRef } from 'react';

export const CombinedGlobeMorph: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // --- GLOBE SETUP ---
    const globePoints: { x: number, y: number, z: number }[] = [];
    const numPoints = 800;
    const globeRadius = Math.min(width, height) * 0.35;
    const phiGlobe = Math.PI * (3 - Math.sqrt(5)); 
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2; 
      const radiusAtY = Math.sqrt(1 - y * y); 
      const theta = phiGlobe * i;
      globePoints.push({
        x: Math.cos(theta) * radiusAtY * globeRadius,
        y: y * globeRadius,
        z: Math.sin(theta) * radiusAtY * globeRadius,
      });
    }

    // --- MORPHING OBJECT SETUP ---
    const phiIcosa = (1 + Math.sqrt(5)) / 2;
    const icosaVertices = [
      [-1,  phiIcosa, 0], [ 1,  phiIcosa, 0], [-1, -phiIcosa, 0], [ 1, -phiIcosa, 0],
      [0, -1,  phiIcosa], [0,  1,  phiIcosa], [0, -1, -phiIcosa], [0,  1, -phiIcosa],
      [ phiIcosa, 0, -1], [ phiIcosa, 0,  1], [-phiIcosa, 0, -1], [-phiIcosa, 0,  1]
    ];
    // inner radius is smaller than globe radius
    const icosaRadius = globeRadius * 0.5;
    for (let i = 0; i < icosaVertices.length; i++) {
      const length = Math.sqrt(icosaVertices[i][0]**2 + icosaVertices[i][1]**2 + icosaVertices[i][2]**2);
      icosaVertices[i][0] = (icosaVertices[i][0] / length) * icosaRadius;
      icosaVertices[i][1] = (icosaVertices[i][1] / length) * icosaRadius;
      icosaVertices[i][2] = (icosaVertices[i][2] / length) * icosaRadius;
    }

    const icosaEdges: [number, number][] = [];
    for (let i = 0; i < icosaVertices.length; i++) {
      for (let j = i + 1; j < icosaVertices.length; j++) {
        const dx = icosaVertices[i][0] - icosaVertices[j][0];
        const dy = icosaVertices[i][1] - icosaVertices[j][1];
        const dz = icosaVertices[i][2] - icosaVertices[j][2];
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (Math.abs(dist - icosaRadius * 1.05146) < 1) {
          icosaEdges.push([i, j]);
        }
      }
    }

    let angleGlobeY = 0;
    let angleIcosaX = 0;
    let angleIcosaY = 0;
    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const fov = 1000;
      
      // -- Animate Globe --
      angleGlobeY += 0.002;
      const cosGY = Math.cos(angleGlobeY);
      const sinGY = Math.sin(angleGlobeY);
      const tiltAngle = 0.3;
      const cosGX = Math.cos(tiltAngle);
      const sinGX = Math.sin(tiltAngle);

      const projectedGlobe = globePoints.map(p => {
        let x1 = p.x * cosGY - p.z * sinGY;
        let z1 = p.z * cosGY + p.x * sinGY;
        let y2 = p.y * cosGX - z1 * sinGX;
        let z2 = z1 * cosGX + p.y * sinGX;
        const scaleProj = fov / (fov + z2);
        return { x: x1 * scaleProj + width / 2, y: y2 * scaleProj + height / 2, z: z2 };
      });

      // -- Animate Icosahedron --
      angleIcosaX += 0.003;
      angleIcosaY += 0.005;
      const cosIX = Math.cos(angleIcosaX);
      const sinIX = Math.sin(angleIcosaX);
      const cosIY = Math.cos(angleIcosaY);
      const sinIY = Math.sin(angleIcosaY);

      const projectedIcosa = icosaVertices.map(v => {
        let x = v[0]; let y = v[1]; let z = v[2];
        let x1 = x * cosIY - z * sinIY;
        let z1 = z * cosIY + x * sinIY;
        let y2 = y * cosIX - z1 * sinIX;
        let z2 = z1 * cosIX + y * sinIX;
        const scaleProj = fov / (fov + z2);
        return { x: x1 * scaleProj + width / 2, y: y2 * scaleProj + height / 2, z: z2 };
      });

      // Z-sorting hack: back of globe, then icosahedron, then front of globe
      const globeBack = projectedGlobe.filter(p => p.z > 0);
      const globeFront = projectedGlobe.filter(p => p.z <= 0);

      // Draw globe back
      globeBack.forEach(p => {
        const opacity = Math.max(0.02, 1 - (p.z + globeRadius) / (2 * globeRadius));
        ctx.beginPath();
        ctx.fillStyle = `rgba(10, 10, 10, ${opacity * 0.3})`;
        ctx.arc(p.x, p.y, opacity * 1.5 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Icosahedron edges
      icosaEdges.forEach(([i, j]) => {
        const p1 = projectedIcosa[i];
        const p2 = projectedIcosa[j];
        const avgZ = (p1.z + p2.z) / 2;
        const opacity = Math.max(0.05, 1 - (avgZ + icosaRadius) / (2 * icosaRadius));
        ctx.beginPath();
        ctx.strokeStyle = `rgba(10, 10, 10, ${opacity * 0.6})`;
        ctx.lineWidth = 1.5;
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw Icosahedron vertices
      projectedIcosa.forEach(p => {
        const opacity = Math.max(0.1, 1 - (p.z + icosaRadius) / (2 * icosaRadius));
        ctx.beginPath();
        ctx.fillStyle = `rgba(245, 197, 24, ${opacity})`;
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw globe front
      globeFront.forEach(p => {
        const opacity = Math.max(0.02, 1 - (p.z + globeRadius) / (2 * globeRadius));
        ctx.beginPath();
        ctx.fillStyle = `rgba(10, 10, 10, ${opacity * 0.8})`;
        ctx.arc(p.x, p.y, opacity * 1.5 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Glowing connection lines on globe front
      const now = Date.now() / 1000;
      projectedGlobe.forEach((p, i) => {
        if (i % 50 === 0 && p.z < 0) {
          const next = projectedGlobe[(i + 15) % projectedGlobe.length];
          if (next && next.z < 0) {
            ctx.beginPath();
            const glow = Math.abs(Math.sin(now * 2 + i));
            ctx.strokeStyle = `rgba(245, 197, 24, ${glow * 0.5})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(next.x, next.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
  );
};
