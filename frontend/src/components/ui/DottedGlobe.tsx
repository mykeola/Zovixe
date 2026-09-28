'use client';

import React, { useEffect, useRef } from 'react';

export const DottedGlobe: React.FC = () => {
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

    const points: { x: number, y: number, z: number, originalY: number }[] = [];
    const numPoints = 800;
    const radius = Math.min(width, height) * 0.35;

    // Fibonacci sphere
    const phi = Math.PI * (3 - Math.sqrt(5)); 
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2; 
      const radiusAtY = Math.sqrt(1 - y * y); 
      const theta = phi * i;

      points.push({
        x: Math.cos(theta) * radiusAtY * radius,
        y: y * radius,
        z: Math.sin(theta) * radiusAtY * radius,
        originalY: y * radius
      });
    }

    let angleY = 0;
    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      angleY += 0.002;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Tilt globe slightly
      const tiltAngle = 0.3;
      const cosX = Math.cos(tiltAngle);
      const sinX = Math.sin(tiltAngle);

      const projected = points.map(p => {
        // rotate Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // rotate X for tilt
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        const fov = 1000;
        const scaleProj = fov / (fov + z2);

        return {
          x: x1 * scaleProj + width / 2,
          y: y2 * scaleProj + height / 2,
          z: z2
        };
      });

      // Sort by Z to draw back to front
      projected.sort((a, b) => b.z - a.z);

      projected.forEach(p => {
        // Opacity drops as points go back
        const opacity = Math.max(0.02, 1 - (p.z + radius) / (2 * radius));
        ctx.beginPath();
        
        // Let's use #F5C518 for front dots, and darker for back dots
        const color = opacity > 0.5 ? `rgba(10, 10, 10, ${opacity * 0.8})` : `rgba(10, 10, 10, ${opacity * 0.3})`;
        ctx.fillStyle = color;
        
        ctx.arc(p.x, p.y, opacity * 1.5 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Add a few glowing connection lines (randomly moving)
      // to simulate "data routing"
      const now = Date.now() / 1000;
      projected.forEach((p, i) => {
        if (i % 50 === 0 && p.z < 0) { // Only front hemisphere
          const next = projected[(i + 15) % projected.length];
          if (next && next.z < 0) {
            ctx.beginPath();
            const glow = Math.abs(Math.sin(now * 2 + i));
            ctx.strokeStyle = `rgba(245, 197, 24, ${glow * 0.5})`; // brand yellow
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
