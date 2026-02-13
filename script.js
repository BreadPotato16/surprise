const btn = document.getElementById('valentineBtn');
const message = document.getElementById('message');
const finalMessage = document.getElementById('finalMessage');
const flowers = document.getElementById('flowers');
const moon = document.getElementById('moon');

let clicks = 0;

const npcMessages = [
  "Click it again",
  "Ayaw undang hehe",
  "Keep going lhangga",
  "You’re doing great lovey",
  "Click me more!",
  "Almost there…",
  "Don’t give up hehehe",
  "go go go",
  "Keep tapping!",
  "Go lovey",
  "Closer to the surprise…",
  "Meow~ 🐱",
  "Click click click!",
  "You’re unstoppable hehe",
  "Nearly there hehe",
  "I’m glowing with love hehe",
  "GO GO GO",
  "Just a few more!",
  "Almost Valentine’s…",
  "One last push 💝"
];

btn.addEventListener('click', () => {
  clicks++;
  console.log(`Click count: ${clicks}`);

  if (clicks >= 20) {
    console.log('Revealing flowers and final message!');
    btn.style.display = 'none';
    message.style.display = 'none';
    moon.style.display = 'block';
    finalMessage.style.display = 'block'; // This shows the message
    setTimeout(() => {
      flowers.style.display = 'block';
    }, 100);
    return;
  }

  if (clicks <= npcMessages.length) {
    message.textContent = npcMessages[clicks - 1];
  }

  const scale = Math.min(1 + clicks * 0.1, 1.5);
  const halfW = (btn.offsetWidth * scale) / 2;
  const halfH = (btn.offsetHeight * scale) / 2;
  const padding = Math.max(20, halfW, halfH);

  const vv = window.visualViewport;
  const w = vv ? vv.width : (window.innerWidth || document.documentElement.clientWidth);
  const h = vv ? vv.height : (window.innerHeight || document.documentElement.clientHeight);

  const maxX = Math.max(1, w - padding * 2);
  const maxY = Math.max(1, h - padding * 2);
  const x = padding + Math.random() * maxX;
  const y = padding + Math.random() * maxY;

  btn.style.position = "fixed";
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
  btn.style.transform = `translate(-50%, -50%) scale(${scale})`;

  requestAnimationFrame(() => {
    const msgPad = 8;
    const msgW = message.offsetWidth;
    const msgH = message.offsetHeight;
    const safeW = Math.max(0, w - msgW - msgPad * 2);
    const safeH = Math.max(0, h - msgH - msgPad * 2);
    let msgX = msgPad + (safeW > 0 ? Math.random() * safeW : 0);
    let msgY = msgPad + (safeH > 0 ? Math.random() * safeH : 0);

    const btnLeft = x - halfW - 24;
    const btnRight = x + halfW + 24;
    const btnTop = y - halfH - 24;
    const btnBottom = y + halfH + 24;
    const overlaps =
      msgX + msgW >= btnLeft &&
      msgX <= btnRight &&
      msgY + msgH >= btnTop &&
      msgY <= btnBottom;
    if (overlaps) {
      msgX = x > w / 2 ? msgPad : w - msgW - msgPad;
      msgY = msgPad + (safeH > 0 ? Math.random() * safeH : 0);
    }

    msgX = Math.max(0, Math.min(msgX, w - msgW - msgPad));
    msgY = Math.max(0, Math.min(msgY, h - msgH - msgPad));

    message.style.position = "fixed";
    message.style.left = `${msgX}px`;
    message.style.top = `${msgY}px`;
    message.style.transform = "none";
    message.style.display = "flex";
  });
});