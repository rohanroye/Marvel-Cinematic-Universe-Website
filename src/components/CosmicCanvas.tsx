import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number; // For 3D depth
  size: number;
  color: string;
  speedX: number;
  speedY: number;
  alpha: number;
  originalAlpha: number;
  glow: boolean;
  decay?: number; // For snap dust fading
}

interface CosmicCanvasProps {
  mode: 'ambient' | 'portal' | 'snap' | 'multiverse' | 'stones';
  activeStoneColor?: string;
  intensity?: number; // 0 to 1
}

export const CosmicCanvas: React.FC<CosmicCanvasProps> = ({
  mode = 'ambient',
  activeStoneColor = '#38BDF8',
  intensity = 0.5,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = mode === 'snap' ? 600 : 300;
    const colors = ['#ffffff', '#f0131e', '#eab308', '#38bdf8', '#a855f7', '#10b981'];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    const createParticle = (isInitial = false): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const radius = mode === 'portal' ? Math.random() * 300 + 100 : Math.random() * 500;
      
      let x = 0;
      let y = 0;
      let z = Math.random() * 800 + 100;

      if (mode === 'portal') {
        x = Math.cos(angle) * radius + canvas.width / 2;
        y = Math.sin(angle) * radius + canvas.height / 2;
      } else {
        x = Math.random() * canvas.width;
        y = Math.random() * canvas.height;
      }

      const alpha = Math.random() * 0.6 + 0.1;
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const color = mode === 'stones' ? activeStoneColor : randomColor;

      return {
        x,
        y,
        z,
        size: Math.random() * 1.5 + 0.5,
        color,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        alpha,
        originalAlpha: alpha,
        glow: Math.random() > 0.85,
        decay: mode === 'snap' ? 0.005 + Math.random() * 0.01 : undefined,
      };
    };

    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX - canvas.width / 2;
      mouseRef.current.targetY = e.clientY - canvas.height / 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Multiverse branching timeline coordinates
    let timelineLines: { x1: number; y1: number; x2: number; y2: number; color: string; speed: number; offset: number }[] = [];
    if (mode === 'multiverse') {
      for (let i = 0; i < 5; i++) {
        timelineLines.push({
          x1: 0,
          y1: (canvas.height / 6) * (i + 1),
          x2: canvas.width,
          y2: (canvas.height / 6) * (i + 1) + (Math.random() - 0.5) * 150,
          color: colors[i % colors.length],
          speed: 0.005 + Math.random() * 0.01,
          offset: Math.random() * 100,
        });
      }
    }

    // Animation Loop
    const render = () => {
      ctx.fillStyle = 'rgba(2, 2, 5, 0.12)'; // Creates motion blur trail
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse tracking
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Draw specialized graphics based on modes
      if (mode === 'multiverse') {
        timelineLines.forEach((line, index) => {
          line.offset += line.speed;
          
          ctx.beginPath();
          ctx.moveTo(line.x1, line.y1);
          
          // Draw wave-like split timeline pathways
          const steps = 20;
          for (let step = 0; step <= steps; step++) {
            const t = step / steps;
            const px = line.x1 + (line.x2 - line.x1) * t;
            let py = line.y1 + (line.y2 - line.y1) * t;
            
            // Apply sine wave distortion for multiple timeline branches
            py += Math.sin(t * Math.PI * 3 + line.offset) * 25 * Math.sin(t * Math.PI);
            ctx.lineTo(px, py);
          }

          ctx.strokeStyle = line.color;
          ctx.lineWidth = 1.2 + Math.sin(line.offset) * 0.5;
          ctx.shadowColor = line.color;
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      }

      if (mode === 'portal') {
        // Draw spinning portals or cosmic wormholes
        const time = Date.now() * 0.001;
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(time * 0.05);

        // Core gold / orange energy glow
        const gradient = ctx.createRadialGradient(0, 0, 50, 0, 0, 320);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(0.3, 'rgba(234, 179, 8, 0.08)');
        gradient.addColorStop(0.8, 'rgba(240, 19, 30, 0.15)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, 320, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw all individual particles
      particles.forEach((p, index) => {
        p.z -= 1.2; // Speed moving towards screen for 3D effect
        if (p.z <= 0) {
          // Reset particles that passed the screen
          const resetP = createParticle();
          particles[index] = { ...resetP, z: 800 };
          return;
        }

        // Project 3D coordinates onto 2D screen
        const scale = 500 / p.z;
        const projectedX = (p.x - canvas.width / 2) * scale + canvas.width / 2 + mouseRef.current.x * 0.15;
        const projectedY = (p.y - canvas.height / 2) * scale + canvas.height / 2 + mouseRef.current.y * 0.15;
        const projectedSize = p.size * scale * 0.6;

        // Skip drawing if outside bounds
        if (projectedX < 0 || projectedX > canvas.width || projectedY < 0 || projectedY > canvas.height) {
          return;
        }

        if (mode === 'snap') {
          // Disintegrating effect: particles float upward, flicker, and decay
          p.x += Math.sin(p.y * 0.02) * 0.3;
          p.y -= Math.abs(p.speedY) * 2.5 + 0.5;
          if (p.decay) {
            p.alpha -= p.decay;
          }
          if (p.alpha <= 0 || p.y < -50) {
            particles[index] = createParticle();
            particles[index].y = canvas.height + Math.random() * 100;
          }
        } else if (mode === 'portal') {
          // Gravitational pull toward center
          const dx = canvas.width / 2 - projectedX;
          const dy = canvas.height / 2 - projectedY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist > 10) {
            p.x += (dx / dist) * 1.5;
            p.y += (dy / dist) * 1.5;
          } else {
            particles[index] = createParticle();
          }
        } else {
          // Standard drift
          p.x += p.speedX;
          p.y += p.speedY;
        }

        // Pulse alpha for ambient breathing effect
        if (p.glow && mode !== 'snap') {
          p.alpha = p.originalAlpha * (0.4 + Math.abs(Math.sin(Date.now() * 0.001 + index)));
        }

        // Render particle
        ctx.beginPath();
        ctx.arc(projectedX, projectedY, Math.max(0.5, projectedSize), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * intensity * 2));
        
        if (p.glow) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        }
        
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode, activeStoneColor, intensity]);

  return (
    <canvas
      ref={canvasRef}
      id="cosmic-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-neutral-950 transition-colors duration-1000"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
