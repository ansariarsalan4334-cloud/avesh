const confetti = document.getElementById("confetti");
const ctx = confetti.getContext("2d");

confetti.width = window.innerWidth;
confetti.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 300; i++) {
    particles.push({
        x: Math.random() * confetti.width,
        y: Math.random() * confetti.height,
        r: Math.random() * 6 + 1,
        d: Math.random() * 20,
        color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
}

function draw() {
    ctx.clearRect(0, 0, confetti.width, confetti.height);
    particles.forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
    });
    update();
}

function update() {
    particles.forEach((p) => {
        p.y += Math.cos(p.d) + 1;
        p.x += Math.sin(p.d);

        if (p.y > confetti.height) p.y = 0;
        if (p.x > confetti.width) p.x = 0;
    });
}

setInterval(draw, 20);
