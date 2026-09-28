'use client';

import React, { useEffect, useRef } from 'react';

export const MorphingObject: React.FC = () => {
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

    const phi = (1 + Math.sqrt(5)) / 2;
    const vertices = [
      [-1,  phi, 0], [ 1,  phi, 0], [-1, -phi, 0], [ 1, -phi, 0],
      [0, -1,  phi], [0,  1,  phi], [0, -1, -phi], [0,  1, -phi],
      [ phi, 0, -1], [ phi, 0,  1], [-phi, 0, -1], [-phi, 0,  1]
    ];

    // normalize and scale
    const scale = Math.min(width, height) * 0.25;
    for (let i = 0; i < vertices.length; i++) {
      const length = Math.sqrt(vertices[i][0]**2 + vertices[i][1]**2 + vertices[i][2]**2);
      vertices[i][0] = (vertices[i][0] / length) * scale;
      vertices[i][1] = (vertices[i][1] / length) * scale;
      vertices[i][2] = (vertices[i][2] / length) * scale;
    }

    const edges: [number, number][] = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const dx = vertices[i][0] - vertices[j][0];
        const dy = vertices[i][1] - vertices[j][1];
        const dz = vertices[i][2] - vertices[j][2];
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        // Distance for icosahedron edges is roughly scale * 1.051
        if (Math.abs(dist - scale * 1.05146) < 1) {
          edges.push([i, j]);
        }
      }
    }

    let angleX = 0;
    let angleY = 0;
    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      angleX += 0.003;
      angleY += 0.005;

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected = vertices.map(v => {
        let x = v[0];
        let y = v[1];
        let z = v[2];

        // rotate Y
        let x1 = x * cosY - z * sinY;
        let z1 = z * cosY + x * sinY;

        // rotate X
        let y2 = y * cosX - z1 * sinX;
        let z2 = z1 * cosX + y * sinX;

        // projection
        const fov = 800;
        const scaleProj = fov / (fov + z2);

        return {
          x: x1 * scaleProj + width / 2,
          y: y2 * scaleProj + height / 2,
          z: z2
        };
      });

      // draw edges
      edges.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];

        // Fade back edges
        const avgZ = (p1.z + p2.z) / 2;
        const opacity = Math.max(0.05, 1 - (avgZ + scale) / (2 * scale));

        ctx.beginPath();
        ctx.strokeStyle = `rgba(10, 10, 10, ${opacity * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // draw vertices
      projected.forEach(p => {
        const opacity = Math.max(0.1, 1 - (p.z + scale) / (2 * scale));
        ctx.beginPath();
        ctx.fillStyle = `rgba(245, 197, 24, ${opacity})`;
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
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
