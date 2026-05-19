class StarField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stars = [];
    this.count = 850;
    this.resize();
    this.init();
    window.addEventListener('resize', () => { this.resize(); this.init(); });
  }

  resize() {
    this.w = this.canvas.width = window.innerWidth;
    this.h = this.canvas.height = window.innerHeight;
  }

  init() {
    this.stars = [];
    for (let i = 0; i < this.count; i++) {
      this.stars.push({
        x: Math.random() * this.w,
        y: Math.random() * this.h * 0.88,
        r: Math.random() * 1.1 + 0.1,
        baseAlpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.018 + 0.004,
        offset: Math.random() * Math.PI * 2,
        color: ['#ffffff','#c8e0ff','#ffe8d0','#b0d4ff'][Math.floor(Math.random()*4)],
      });
    }
  }

  update(t) {
    for (const s of this.stars) {
      s.alpha = s.baseAlpha * (0.45 + 0.55 * Math.sin(t * s.speed * 60 + s.offset));
    }
  }

  draw(ctx) {
    for (const s of this.stars) {
      ctx.save();
      ctx.globalAlpha = s.alpha ?? s.baseAlpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
