// Countdown Timer
const countdown = document.getElementById('countdown');
const targetDate = new Date("Jan 1, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000*60*60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000*60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdown.innerHTML = `
      <span>${days}d</span>
      <span>${hours}h</span>
      <span>${minutes}m</span>
      <span>${seconds}s</span>
    `;

    if (distance < 0) {
        countdown.innerHTML = "🎉 Happy New Year 2026! 🎉";
        clearInterval(countdownInterval);
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Fireworks Animation
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function Firework() {
  this.x = random(0, canvas.width);
  this.y = canvas.height;
  this.targetY = random(50, canvas.height / 2);
  this.color = `hsl(${Math.random()*360}, 100%, 50%)`;
  this.speed = random(2,5);
}

Firework.prototype.update = function() {
  this.y -= this.speed;
  if(this.y <= this.targetY) {
    this.explode();
    this.reset();
  }
}

Firework.prototype.explode = function() {
  for(let i=0; i<30; i++){
    particles.push(new Particle(this.x, this.y, this.color));
  }
}

Firework.prototype.reset = function() {
  this.x = random(0, canvas.width);
  this.y = canvas.height;
  this.targetY = random(50, canvas.height / 2);
  this.color = `hsl(${Math.random()*360}, 100%, 50%)`;
  this.speed = random(2,5);
}

function Particle(x, y, color){
  this.x = x;
  this.y = y;
  this.color = color;
  this.radius = random(2,4);
  this.speedX = random(-5,5);
  this.speedY = random(-5,5);
  this.alpha = 1;
}

Particle.prototype.update = function(){
  this.x += this.speedX;
  this.y += this.speedY;
  this.alpha -= 0.02;
}

Particle.prototype.draw = function(){
  ctx.save();
  ctx.globalAlpha = this.alpha;
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
  ctx.fillStyle = this.color;
  ctx.fill();
  ctx.restore();
}

let fireworks = [];
let particles = [];

for(let i=0;i<5;i++){
  fireworks.push(new Firework());
}

function animate(){
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  fireworks.forEach(fw => fw.update());
  particles.forEach((p, index) => {
    p.update();
    p.draw();
    if(p.alpha <= 0) particles.splice(index,1);
  });

  requestAnimationFrame(animate);
}

animate();
