const LETTERS = ["A", "B", "C", "D"];

// 5 ta savol o'zgarmadi; har birida 4 ta yangi javob (2 yaxshi, 1 o'rtacha, 1 yomon)
const QUESTIONS = [
  {
    savol: "Onajon, rostini ayting: men qanday farzandman?",
    variantlar: [
      { matn: "Har doim menga suyanadigan va aqlli farzandsan", daraja: "yaxshi", reaksiya: "Rahmat, Onajon! Har doim ishonchingizni oqlayman." },
      { matn: "Ba'zan ko'nglimga qaraysan, ba'zan erka bo'lasan", daraja: "ortacha", reaksiya: "Halol javob uchun rahmat! Yaxshi tomonimni ko'paytiraman." },
      { matn: "Ko'p gap qaytarmasang ham, ba'zan qaysarlik qilasan", daraja: "yomon", reaksiya: "Tan olaman, qaysarlikni kamaytiraman!" },
      { matn: "Uyimizga fayz va quvonch olib keladigan farzandsan", daraja: "yaxshi", reaksiya: "Bu so'zlaringiz menga eng katta sovg'a!" }
    ]
  },
  {
    savol: "Men sizga uyda qay darajada yordam beraman?",
    variantlar: [
      { matn: "Aytmasam, o'zing bilib qilishing kamroq", daraja: "yomon", reaksiya: "To'g'ri aytdingiz! Endi aytmasangiz ham yordam beraman." },
      { matn: "Ishlarni tez va chin dildan bajarib berasan", daraja: "yaxshi", reaksiya: "Sizga yordam berish menga juda yoqadi!" },
      { matn: "Vaqting bo'lganda yordaming tegib turadi", daraja: "ortacha", reaksiya: "Endi siz uchun ko'proq vaqt ajrataman!" },
      { matn: "Og'ir paytlarda ham doim yonimda turasan", daraja: "yaxshi", reaksiya: "Doim yoningizdaman, Onajon!" }
    ]
  },
  {
    savol: "Mening eng esda qolarli odatim siz uchun nima?",
    variantlar: [
      { matn: "Kechga qolmay xabar berib, meni xavotirga qo'ymasliging", daraja: "yaxshi", reaksiya: "Sizning tinchligingiz men uchun eng muhim!" },
      { matn: "Ba'zan jiddiy, ba'zan juda quvnoq yurishing", daraja: "ortacha", reaksiya: "Kayfiyatimni har doim ko'tarib yurishga harakat qilaman." },
      { matn: "Ishlarni keyinga surib qo'yish odatingsiz bo'lmasdi", daraja: "yomon", reaksiya: "Endi hamma ishni vaqtida qilaman!" },
      { matn: "Doim samimiy va hurmat bilan muomala qilishing", daraja: "yaxshi", reaksiya: "Bu sizning tarbiyangiz natijasi, rahmat!" }
    ]
  },
  {
    savol: "Biz farzandlar bilan o'tgan vaqtingizni qanday baholaysiz?",
    variantlar: [
      { matn: "Har bir daqiqasi menga kuch va baxt beradi", daraja: "yaxshi", reaksiya: "Biz ham sizning mehringiz bilan baxtlimiz!" },
      { matn: "Ba'zan haddan tashqari charchatib qo'yasizlar", daraja: "yomon", reaksiya: "Uzr, Onajon! Endi sizni asrab-avaylaymiz." },
      { matn: "Oson emas, lekin baribir ko'nglim xotirjam", daraja: "ortacha", reaksiya: "Ko'nglingiz doim xotirjam bo'lsin!" },
      { matn: "Hech narsaga alishib bo'lmaydigan eng qadrli damlar", daraja: "yaxshi", reaksiya: "Yurakdan chiqqan bu gaplar uchun rahmat!" }
    ]
  },
  {
    savol: "Kelajakda mendan eng ko'p nimani kutasiz?",
    variantlar: [
      { matn: "O'zingga beparvo bo'lmasdan, tartibli yurishingni", daraja: "yomon", reaksiya: "Va'da beraman, endi o'zimga ham ko'proq e'tibor beraman!" },
      { matn: "Halol mehnat bilan o'z o'rningni topishingni", daraja: "yaxshi", reaksiya: "Duolaringiz bilan albatta erishaman!" },
      { matn: "Hech bo'lmasa ko'p asabiylashmay yashashingni", daraja: "ortacha", reaksiya: "Rahmat, maslahatingizni doim eslab yuraman!" },
      { matn: "Men bilan birga uzoq va baxtli umr ko'rishingni", daraja: "yaxshi", reaksiya: "Ilohim, doim birga baxtli bo'laylik!" }
    ]
  }
];

const screenWelcome = document.getElementById("screen-welcome");
const screenQuiz = document.getElementById("screen-quiz");
const screenBridge = document.getElementById("screen-bridge");
const screenGift = document.getElementById("screen-gift");

const btnStart = document.getElementById("btn-start");
const btnOpenGift = document.getElementById("btn-open-gift");
const btnReplay = document.getElementById("btn-replay");

const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const reactionBox = document.getElementById("reaction-box");
const giftMessage = document.getElementById("gift-message");
const canvasFrame = document.querySelector(".canvas-frame");

let currentIndex = 0;
let animationId = null;

function showScreen(target) {
  [screenWelcome, screenQuiz, screenBridge, screenGift].forEach((s) =>
    s.classList.remove("active")
  );
  target.classList.add("active");
}

function spawnBurst(x, y, daraja) {
  const symbols =
    daraja === "yaxshi"
      ? ["✦", "❖", "✿", "★"]
      : daraja === "ortacha"
      ? ["✦", "◈", "✿"]
      : ["✧", "•"];

  for (let i = 0; i < 14; i++) {
    const el = document.createElement("span");
    el.className = "burst-particle";
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.28;
    const dist = 55 + Math.random() * 65;
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist - 20}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  questionCounter.textContent = `${currentIndex + 1} / ${QUESTIONS.length}`;
  progressFill.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
  questionText.textContent = q.savol;
  optionsList.innerHTML = "";
  reactionBox.textContent = "";
  reactionBox.classList.remove("show");

  q.variantlar.forEach((v, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.style.animationDelay = `${i * 0.08}s`;

    const badge = document.createElement("span");
    badge.className = "option-badge";
    badge.textContent = LETTERS[i];

    const label = document.createElement("span");
    label.textContent = v.matn;

    btn.appendChild(badge);
    btn.appendChild(label);
    btn.addEventListener("click", (e) => handleSelect(btn, v, e));
    optionsList.appendChild(btn);
  });
}

function handleSelect(clickedBtn, variant, event) {
  const allBtns = optionsList.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));
  clickedBtn.classList.add(`selected-${variant.daraja}`);

  const rect = clickedBtn.getBoundingClientRect();
  spawnBurst(
    event.clientX || rect.left + rect.width / 2,
    event.clientY || rect.top + rect.height / 2,
    variant.daraja
  );

  reactionBox.textContent = variant.reaksiya;
  reactionBox.classList.add("show");

  setTimeout(() => {
    currentIndex++;
    if (currentIndex < QUESTIONS.length) {
      renderQuestion();
    } else {
      showScreen(screenBridge);
    }
  }, 3500);
}

btnStart.addEventListener("click", () => {
  currentIndex = 0;
  showScreen(screenQuiz);
  renderQuestion();
});

btnOpenGift.addEventListener("click", () => {
  showScreen(screenGift);
  startTurtleAnimation();
});

btnReplay.addEventListener("click", () => {
  startTurtleAnimation();
});

// Orqa fonda oltin-qora yulduzlar va suzuvchi oltin gul barglari
(function initBgScene() {
  const c = document.getElementById("bg-stars");
  const ctx = c.getContext("2d");
  function resize() {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    r: Math.random() * 1.9 + 0.5,
    vy: Math.random() * 0.25 + 0.08,
    phase: Math.random() * Math.PI * 2
  }));

  const petals = Array.from({ length: 16 }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    size: Math.random() * 7 + 5,
    vy: Math.random() * 0.55 + 0.25,
    vx: Math.random() * 0.5 - 0.25,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.025
  }));

  function frame() {
    ctx.clearRect(0, 0, c.width, c.height);

    for (const s of stars) {
      s.phase += 0.02;
      s.y -= s.vy;
      if (s.y < -5) {
        s.y = c.height + 5;
        s.x = Math.random() * c.width;
      }
      const alpha = 0.2 + Math.abs(Math.sin(s.phase)) * 0.65;
      ctx.fillStyle = `rgba(247, 223, 133, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const p of petals) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.rot) * 0.25;
      p.rot += p.vrot;
      if (p.y > c.height + 15) {
        p.y = -15;
        p.x = Math.random() * c.width;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = "rgba(18, 15, 10, 0.72)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }
  frame();
})();

// Turtle uslubidagi oltin va qora jonli chizish + yakuniy fon animatsiyasi
function startTurtleAnimation() {
  if (animationId) cancelAnimationFrame(animationId);
  giftMessage.classList.remove("show");
  if (canvasFrame) canvasFrame.classList.remove("glow");

  const canvas = document.getElementById("turtle-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2 - 12;

  ctx.fillStyle = "#050508";
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 75; i++) {
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,245,200,0.65)" : "rgba(212,175,55,0.6)";
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.8 + 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const commands = [];

  const spiralCount = 60;
  for (let i = 0; i < spiralCount; i++) {
    const angle = (i * Math.PI * 2) / spiralCount;
    const r = 148 + (i % 6) * 9;
    const x1 = cx + Math.cos(angle) * 42;
    const y1 = cy + Math.sin(angle) * 42;
    const x2 = cx + Math.cos(angle + 0.52) * r;
    const y2 = cy + Math.sin(angle + 0.52) * r;
    commands.push({
      type: "line",
      x1, y1, x2, y2,
      color: i % 2 === 0 ? "rgba(212,175,55,0.36)" : "rgba(247,223,133,0.18)",
      width: 1.4
    });
  }

  for (let i = 0; i < 72; i++) {
    const a1 = (i * Math.PI * 2) / 72;
    const a2 = ((i + 1) * Math.PI * 2) / 72;
    commands.push({
      type: "line",
      x1: cx + Math.cos(a1) * 195,
      y1: cy + Math.sin(a1) * 195,
      x2: cx + Math.cos(a2) * 195,
      y2: cy + Math.sin(a2) * 195,
      color: i % 3 === 0 ? "#f7df85" : "rgba(212,175,55,0.45)",
      width: 1.5
    });
  }

  const heartPoints = [];
  for (let i = 0; i <= 260; i++) {
    const t = (i / 260) * Math.PI * 2;
    const x = cx + 16 * Math.pow(Math.sin(t), 3) * 9.5;
    const y = cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 9.5;
    heartPoints.push({ x, y });
  }
  for (let i = 1; i < heartPoints.length; i++) {
    commands.push({
      type: "line",
      x1: heartPoints[i - 1].x,
      y1: heartPoints[i - 1].y,
      x2: heartPoints[i].x,
      y2: heartPoints[i].y,
      color: "#f7df85",
      width: 3.5
    });
  }
  commands.push({ type: "fillHeart", points: heartPoints });

  const flowers = [
    { fx: cx - 235, fy: cy - 35, size: 30, fill: "#14110b", stroke: "#f7df85" },
    { fx: cx + 235, fy: cy - 35, size: 30, fill: "#14110b", stroke: "#f7df85" },
    { fx: cx - 270, fy: cy + 95, size: 22, fill: "#2a200d", stroke: "#d4af37" },
    { fx: cx + 270, fy: cy + 95, size: 22, fill: "#2a200d", stroke: "#d4af37" },
    { fx: cx - 250, fy: cy - 155, size: 18, fill: "#12100b", stroke: "#f7df85" },
    { fx: cx + 250, fy: cy - 155, size: 18, fill: "#12100b", stroke: "#f7df85" }
  ];
  flowers.forEach((f) => {
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI * 2) / 12;
      commands.push({
        type: "petal",
        fx: f.fx,
        fy: f.fy,
        size: f.size,
        angle: a,
        fill: f.fill,
        stroke: f.stroke
      });
    }
    commands.push({ type: "dot", x: f.fx, y: f.fy, r: f.size * 0.3, color: "#f7df85" });
  });

  commands.push({ type: "star", x: cx, y: cy - 165, r: 16 });

  let idx = 0;

  function drawTurtleCursor(x, y) {
    ctx.save();
    ctx.fillStyle = "#fff5c8";
    ctx.shadowColor = "#f7df85";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function startFinaleLoop() {
    const snapshot = document.createElement("canvas");
    snapshot.width = w;
    snapshot.height = h;
    snapshot.getContext("2d").drawImage(canvas, 0, 0);

    const twinkleStars = Array.from({ length: 48 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.045 + 0.015
    }));

    const sparkles = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: h + Math.random() * 80,
      r: Math.random() * 2.3 + 0.9,
      vy: Math.random() * 0.9 + 0.4,
      vx: (Math.random() - 0.5) * 0.45,
      alpha: Math.random() * 0.7 + 0.3
    }));

    const fallingPetals = Array.from({ length: 12 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 6 + 4,
      vy: Math.random() * 0.65 + 0.3,
      vx: (Math.random() - 0.5) * 0.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03
    }));

    let meteor = null;
    let tick = 0;

    function drawFourPointStar(x, y, size, alpha) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 242, 185, ${alpha})`;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? size : size * 0.28;
        const a = (i * Math.PI) / 4;
        const px = x + Math.cos(a) * rad;
        const py = y + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function finaleFrame() {
      tick += 0.03;
      ctx.drawImage(snapshot, 0, 0);

      const pulseR = 165 + Math.sin(tick * 1.6) * 18;
      const glow = ctx.createRadialGradient(cx, cy - 10, 40, cx, cy - 10, pulseR);
      glow.addColorStop(0, "rgba(247, 223, 133, 0.14)");
      glow.addColorStop(0.65, "rgba(212, 175, 55, 0.06)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, pulseR, 0, Math.PI * 2);
      ctx.fill();

      for (const s of twinkleStars) {
        s.phase += s.speed;
        const a = 0.15 + Math.abs(Math.sin(s.phase)) * 0.85;
        drawFourPointStar(s.x, s.y, s.r * 2.1, a);
      }

      for (const sp of sparkles) {
        sp.y -= sp.vy;
        sp.x += sp.vx + Math.sin(tick + sp.r) * 0.25;
        if (sp.y < -10) {
          sp.y = h + 10;
          sp.x = Math.random() * w;
        }
        ctx.fillStyle = `rgba(247, 223, 133, ${sp.alpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of fallingPetals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.rot) * 0.35;
        p.rot += p.vrot;
        if (p.y > h + 16) {
          p.y = -16;
          p.x = Math.random() * w;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = "rgba(18, 14, 9, 0.8)";
        ctx.strokeStyle = "rgba(247, 223, 133, 0.72)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (!meteor && Math.random() < 0.012) {
        meteor = {
          x: Math.random() * w * 0.65,
          y: Math.random() * h * 0.28,
          vx: 6 + Math.random() * 2.5,
          vy: 2.2 + Math.random() * 1.4,
          life: 1
        };
      }
      if (meteor) {
        const grad = ctx.createLinearGradient(
          meteor.x, meteor.y,
          meteor.x - meteor.vx * 12, meteor.y - meteor.vy * 12
        );
        grad.addColorStop(0, `rgba(255, 245, 200, ${meteor.life})`);
        grad.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * 12, meteor.y - meteor.vy * 12);
        ctx.stroke();

        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life -= 0.025;
        if (meteor.life <= 0) meteor = null;
      }

      ctx.fillStyle = "#f7df85";
      ctx.font = "bold 24px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("Onajon, sizni yaxshi ko'raman!", cx, h - 34);

      animationId = requestAnimationFrame(finaleFrame);
    }

    finaleFrame();
  }

  function step() {
    const batch = 5;
    let lastPos = null;

    for (let b = 0; b < batch && idx < commands.length; b++, idx++) {
      const cmd = commands[idx];
      if (cmd.type === "line") {
        ctx.strokeStyle = cmd.color;
        ctx.lineWidth = cmd.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cmd.x1, cmd.y1);
        ctx.lineTo(cmd.x2, cmd.y2);
        ctx.stroke();
        lastPos = { x: cmd.x2, y: cmd.y2 };
      } else if (cmd.type === "fillHeart") {
        const grad = ctx.createRadialGradient(cx, cy - 22, 18, cx, cy, 175);
        grad.addColorStop(0, "rgba(247, 223, 133, 0.92)");
        grad.addColorStop(0.38, "rgba(180, 138, 34, 0.88)");
        grad.addColorStop(0.82, "rgba(26, 20, 10, 0.96)");
        grad.addColorStop(1, "rgba(10, 9, 7, 0.98)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        cmd.points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#f7df85";
        ctx.lineWidth = 3.2;
        ctx.stroke();
      } else if (cmd.type === "petal") {
        ctx.save();
        ctx.translate(cmd.fx, cmd.fy);
        ctx.rotate(cmd.angle);
        ctx.fillStyle = cmd.fill;
        ctx.strokeStyle = cmd.stroke;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(cmd.size * 0.72, 0, cmd.size * 0.65, cmd.size * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        lastPos = { x: cmd.fx + Math.cos(cmd.angle) * cmd.size, y: cmd.fy + Math.sin(cmd.angle) * cmd.size };
      } else if (cmd.type === "dot") {
        ctx.fillStyle = cmd.color;
        ctx.beginPath();
        ctx.arc(cmd.x, cmd.y, cmd.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (cmd.type === "star") {
        ctx.save();
        ctx.fillStyle = "#f7df85";
        ctx.shadowColor = "#f7df85";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        for (let s = 0; s < 8; s++) {
          const rad = s % 2 === 0 ? cmd.r : cmd.r * 0.35;
          const a = (s * Math.PI) / 4 - Math.PI / 2;
          const px = cmd.x + Math.cos(a) * rad;
          const py = cmd.y + Math.sin(a) * rad;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    if (idx < commands.length) {
      if (lastPos) drawTurtleCursor(lastPos.x, lastPos.y);
      animationId = requestAnimationFrame(step);
    } else {
      if (canvasFrame) canvasFrame.classList.add("glow");
      giftMessage.classList.add("show");
      startFinaleLoop();
    }
  }

  step();
}