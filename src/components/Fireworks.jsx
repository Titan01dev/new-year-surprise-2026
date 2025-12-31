import { useEffect, useRef } from "react";

export default function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Mobile Optimization
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 40 : 80; // More particles for advanced look
    const fireworkChance = isMobile ? 0.03 : 0.05;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    let fireworks = [];
    let particles = [];

    // --- PHYSICS HELPERS ---
    const random = (min, max) => Math.random() * (max - min) + min;

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.sx = this.x;
        this.sy = this.y;
        this.tx = Math.random() * canvas.width;
        this.ty = Math.random() * (canvas.height * 0.5); 
        
        this.distanceToTarget = Math.hypot(this.sx - this.tx, this.sy - this.ty);
        this.distanceTraveled = 0;
        
        const angle = Math.atan2(this.ty - this.sy, this.tx - this.sx);
        this.speed = 2;
        this.acceleration = 1.05;
        this.brightness = random(50, 70);
        this.hue = random(0, 360); // Random base color
        this.coordinates = [];
        this.coordinateCount = 3;

        while (this.coordinateCount--) {
          this.coordinates.push([this.x, this.y]);
        }
      }

      update(index) {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);
        this.speed *= this.acceleration;

        const vx = Math.cos(Math.atan2(this.ty - this.y, this.tx - this.x)) * this.speed;
        const vy = Math.sin(Math.atan2(this.ty - this.y, this.tx - this.x)) * this.speed;

        this.distanceTraveled = Math.hypot(this.sx - this.x, this.sy - this.y);
        this.x += vx;
        this.y += vy;

        if (this.distanceTraveled >= this.distanceToTarget) {
          createParticles(this.tx, this.ty, this.hue);
          fireworks.splice(index, 1);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.moveTo(
          this.coordinates[this.coordinates.length - 1][0],
          this.coordinates[this.coordinates.length - 1][1]
        );
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = `hsl(${this.hue}, 100%, ${this.brightness}%)`;
        ctx.stroke();
      }
    }

    class Particle {
      constructor(x, y, hue) {
        this.x = x;
        this.y = y;
        this.coordinates = [];
        this.coordinateCount = 5;
        while (this.coordinateCount--) {
          this.coordinates.push([this.x, this.y]);
        }
        
        // Advanced Physics
        this.angle = random(0, Math.PI * 2);
        this.speed = random(1, 15); // Faster explosion
        this.friction = 0.95; // Air resistance (Realism)
        this.gravity = 1;     // Gravity (Fall down)
        
        this.hue = random(hue - 20, hue + 20); // Color variation
        this.brightness = random(50, 80);
        this.alpha = 1;
        this.decay = random(0.015, 0.03);
      }

      update(index) {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);
        
        // Apply Physics
        this.speed *= this.friction;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + this.gravity;
        
        this.alpha -= this.decay;
        this.brightness -= random(0, 3); // Twinkle effect

        if (this.alpha <= this.decay) {
          particles.splice(index, 1);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.moveTo(
          this.coordinates[this.coordinates.length - 1][0],
          this.coordinates[this.coordinates.length - 1][1]
        );
        ctx.lineTo(this.x, this.y);
        // HSLA allows for transparency fading
        ctx.strokeStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`;
        ctx.stroke();
      }
    }

    function createParticles(x, y, hue) {
      let count = particleCount;
      while (count--) {
        particles.push(new Particle(x, y, hue));
      }
    }

    const loop = () => {
      animationFrameId = requestAnimationFrame(loop);

      // "destination-out" creates the fading trail effect
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.5)"; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.globalCompositeOperation = "lighter";

      if (Math.random() < fireworkChance) { 
        fireworks.push(new Firework());
      }

      let i = fireworks.length;
      while (i--) {
        fireworks[i].draw();
        fireworks[i].update(i);
      }

      let k = particles.length;
      while (k--) {
        particles[k].draw();
        particles[k].update(k);
      }
    };

    loop();

    return () => {
      window.removeEventListener("resize", setSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    // Kept exactly as you wanted: Background Layer (-z-10) with the gradient
    <div className="fixed inset-0 w-full h-[100dvh] -z-10 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  );
}