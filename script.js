
const canvas = document.getElementById("canvas");
const clearBtn = document.getElementById("clearBtn");

let startTime = 0;
let startX = 0;
let startY = 0;
let activePointer = null;

canvas.addEventListener("pointerdown", (e) => {
  if (activePointer !== null) return;

  activePointer = e.pointerId;
  startTime = Date.now();

  const rect = canvas.getBoundingClientRect();
  startX = e.clientX - rect.left;
  startY = e.clientY - rect.top;
});

canvas.addEventListener("pointerup", (e) => {
  if (e.pointerId !== activePointer) return;

  const holdTime = Date.now() - startTime;

  // 按住越久，圓圈越大
  const size = Math.min(30 + holdTime * 0.3, 300);

  // 隨機顏色
  const color = `hsl(${Math.random() * 360}, 80%, 60%)`;

  // 建立圓圈
  const circle = document.createElement("div");

  circle.style.position = "absolute";
  circle.style.width = size + "px";
  circle.style.height = size + "px";
  circle.style.left = startX - size / 2 + "px";
  circle.style.top = startY - size / 2 + "px";
  circle.style.backgroundColor = color;
  circle.style.borderRadius = "50%";
  circle.style.opacity = "0.8";
  circle.style.pointerEvents = "none";

  canvas.appendChild(circle);

  activePointer = null;
});

canvas.addEventListener("pointercancel", () => {
  activePointer = null;
});

// 清空所有圓圈
clearBtn.addEventListener("click", () => {
  canvas.querySelectorAll("div:not(.hint)")
    .forEach(circle => circle.remove());
});
