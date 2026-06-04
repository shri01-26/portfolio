// src/components/FloatingCubes.jsx
import React, { useEffect, useRef } from 'react';

const FloatingCubes = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let cubes = [];
    let time = 0;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initCubes();
    };
    
    class Cube {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 30 + 20;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.02;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = `hsl(${Math.random() * 60 + 240}, 70%, 60%)`;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotSpeed;
        
        if (this.x < -this.size) this.x = canvas.width + this.size;
        if (this.x > canvas.width + this.size) this.x = -this.size;
        if (this.y < -this.size) this.y = canvas.height + this.size;
        if (this.y > canvas.height + this.size) this.y = -this.size;
      }
      
      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        // Draw cube wireframe
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        
        const w = this.size;
        const h = this.size;
        
        ctx.strokeRect(-w/2, -h/2, w, h);
        ctx.beginPath();
        ctx.moveTo(-w/2, -h/2);
        ctx.lineTo(-w/2 + 10, -h/2 - 10);
        ctx.lineTo(w/2 + 10, -h/2 - 10);
        ctx.lineTo(w/2, -h/2);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(w/2, -h/2);
        ctx.lineTo(w/2 + 10, -h/2 - 10);
        ctx.lineTo(w/2 + 10, h/2 - 10);
        ctx.lineTo(w/2, h/2);
        ctx.stroke();
        
        ctx.restore();
      }
    }
    
    function initCubes() {
      cubes = [];
      for (let i = 0; i < 15; i++) {
        cubes.push(new Cube());
      }
    }
    
    function drawLines() {
      for (let i = 0; i < cubes.length; i++) {
        for (let j = i + 1; j < cubes.length; j++) {
          const dx = cubes[i].x - cubes[j].x;
          const dy = cubes[i].y - cubes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 200) {
            ctx.beginPath();
            ctx.moveTo(cubes[i].x, cubes[i].y);
            ctx.lineTo(cubes[j].x, cubes[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${1 - dist / 200})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }
    
    function animate() {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      cubes.forEach(cube => {
        cube.update();
        cube.draw();
      });
      
      drawLines();
      time += 0.01;
      requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resize);
    resize();
    animate();
    
    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" style={{ width: '100%', height: '100%', background: '#0f172a' }} />;
};

export default FloatingCubes;