import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let nodes = [];
    let codeDrops = [];
    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resize();
        initNodes();
        initCodeDrops();
      }, 200);
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY + window.scrollY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    class Node {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.15;
        this.speedY = (Math.random() - 0.5) * 0.15;
        this.opacity = Math.random() * 0.25 + 0.05;
        this.pulseSpeed = Math.random() * 0.015 + 0.003;
        this.pulseOffset = Math.random() * Math.PI * 2;
      }

      update(time) {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;

        // Mouse interaction - repel/attract
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const interactRadius = 150;

        if (dist < interactRadius) {
          const force = (interactRadius - dist) / interactRadius;
          const angle = Math.atan2(dy, dx);
          // Swirl effect around the cursor with slight repel
          const swirlAngle = angle + Math.PI / 2;
          this.x += Math.cos(swirlAngle) * force * 3 + Math.cos(angle) * force * 1;
          this.y += Math.sin(swirlAngle) * force * 3 + Math.sin(angle) * force * 1;
          // Boost opacity near cursor
          this.currentOpacity = this.opacity + force * 0.6;
          this.currentSize = this.size + force * 3;
        } else {
          this.currentOpacity = this.opacity + Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.06;
          this.currentSize = this.size;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.currentSize || this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${Math.max(0, this.currentOpacity || this.opacity)})`;
        ctx.fill();

        if ((this.currentSize || this.size) > 1) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, (this.currentSize || this.size) * 4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 211, 238, ${Math.max(0, (this.currentOpacity || this.opacity) * 0.06)})`;
          ctx.fill();
        }
      }
    }

    class CodeDrop {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.speed = Math.random() * 0.3 + 0.1;
        this.opacity = Math.random() * 0.06 + 0.01;
        this.char = this.getChar();
        this.changeInterval = Math.random() * 200 + 100;
        this.lastChange = 0;
        this.fontSize = Math.random() * 6 + 8;
      }

      getChar() {
        const chars = '01アイウエオカキクケコ∑∏∫∂λσπ{}[]<>/=+';
        return chars[Math.floor(Math.random() * chars.length)];
      }

      update(time) {
        this.y += this.speed;
        if (this.y > canvas.height + 20) this.reset();
        if (time - this.lastChange > this.changeInterval) {
          this.char = this.getChar();
          this.lastChange = time;
        }

        // Mouse makes nearby code brighter
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          this.drawOpacity = this.opacity + (1 - dist / 200) * 0.4;
        } else {
          this.drawOpacity = this.opacity;
        }
      }

      draw() {
        ctx.font = `${this.fontSize}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(34, 211, 238, ${this.drawOpacity || this.opacity})`;
        ctx.fillText(this.char, this.x, this.y);
      }
    }

    const initNodes = () => {
      const count = Math.min(canvas.width * canvas.height / 20000, 100);
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push(new Node());
      }
    };

    const initCodeDrops = () => {
      const count = Math.min(canvas.width / 25, 40);
      codeDrops = [];
      for (let i = 0; i < count; i++) {
        const drop = new CodeDrop();
        drop.y = Math.random() * canvas.height;
        codeDrops.push(drop);
      }
    };

    const drawConnections = () => {
      const maxDist = 100;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            let opacity = (1 - dist / maxDist) * 0.03;
            
            // Brighten connections near mouse
            const midX = (nodes[i].x + nodes[j].x) / 2;
            const midY = (nodes[i].y + nodes[j].y) / 2;
            const mouseDist = Math.sqrt((midX - mouse.x) ** 2 + (midY - mouse.y) ** 2);
            if (mouseDist < 150) {
              opacity += (1 - mouseDist / 150) * 0.08;
            }

            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw lines from nodes to mouse if close
        const dxM = nodes[i].x - mouse.x;
        const dyM = nodes[i].y - mouse.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < 220) {
          const opacity = (1 - distM / 220) * 0.25;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    };

    // Draw cursor glow on canvas
    const drawCursorGlow = () => {
      if (mouse.x < 0) return;
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 250);
      gradient.addColorStop(0, 'rgba(34, 211, 238, 0.08)');
      gradient.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 250, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    };

    const animate = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      codeDrops.forEach(d => {
        d.update(time);
        d.draw();
      });

      nodes.forEach(n => {
        n.update(time);
        n.draw();
      });

      drawConnections();
      drawCursorGlow();
      animationId = requestAnimationFrame(animate);
    };

    resize();
    initNodes();
    initCodeDrops();
    animate(0);

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const resizeObserver = new ResizeObserver(() => {
      const newHeight = document.documentElement.scrollHeight;
      if (canvas.height !== newHeight) {
        canvas.height = newHeight;
      }
    });
    resizeObserver.observe(document.body);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
};

export default ParticleBackground;
