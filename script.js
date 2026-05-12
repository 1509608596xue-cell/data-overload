const screen = document.getElementById("screen");

const bgVideo = document.getElementById("bgVideo");

const enterButton =
  document.getElementById("enterButton");

const startScreen =
  document.getElementById("startScreen");


/* 点击进入 */

enterButton.addEventListener("click", () => {

  bgVideo.play();

  startScreen.style.display = "none";

});


/* 信息内容 */

const messages = [

  "USER_051013 DETECTED",
  "LOCATION DATA COLLECTED",
  "HEART RATE: 89 BPM",
  "SCREEN TIME: 07:42:19",
  "CCTV RECORDING ACTIVE",
  "DEVICE CONNECTED",
  "SEARCH HISTORY SAVED",
  "MOVEMENT TRACKED",
  "FACE ID LOGGED",
  "AUDIO INPUT ENABLED",
  "DATA TRANSFER COMPLETE",
  "BATTERY LEVEL: 46%",
  "GPS SIGNAL FOUND",
  "UNKNOWN FILE OPENED",
  "PERSONAL DATA ARCHIVED",
  "ERROR: PRIVACY NOT FOUND",
  "2026.04.24",
  "WATCH DATA SYNCED",
  "MICROPHONE ACTIVE",
  "SURVEILLANCE ONLINE",
  "USER TRACKED",
  "DNA ARCHIVED",
  "MEMORY STORED",
  "EYE MOVEMENT DETECTED",
  "SOCIAL DATA SAVED",
  "CLOUD BACKUP COMPLETE"

];


/* 创建爆炸信息 */

function createInfo() {

  const text =
    document.createElement("div");

  text.classList.add("info");

  if (Math.random() > 0.82) {
    text.classList.add("warning");
  }

  text.innerText =
    messages[
    Math.floor(
      Math.random() * messages.length
    )
    ];

  text.style.left = "50vw";
  text.style.top = "50vh";

  const x =
    (Math.random() - 0.5) *
    window.innerWidth *
    1.8;

  const y =
    (Math.random() - 0.5) *
    window.innerHeight *
    1.8;

  text.style.setProperty("--x", `${x}px`);
  text.style.setProperty("--y", `${y}px`);

  screen.appendChild(text);
}


/* 连续生成 */

for (let i = 0; i < 180; i++) {

  setTimeout(createInfo, i * 20);

}



/* MATRIX代码雨 */

const canvas =
  document.getElementById("matrix");

const ctx =
  canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
  "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&@USERDATA";

const fontSize = 16;

const columns =
  canvas.width / fontSize;

const drops = [];


/* 初始化 */

for (let i = 0; i < columns; i++) {
  drops[i] = 1;
}


/* 绘制 */

function drawMatrix() {

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  ctx.fillStyle = "#00ff66";

  ctx.font =
    fontSize + "px Courier New";

  for (let i = 0; i < drops.length; i++) {

    const text =
      letters[
      Math.floor(
        Math.random() * letters.length
      )
      ];

    ctx.fillText(
      text,
      i * fontSize,
      drops[i] * fontSize
    );

    if (
      drops[i] * fontSize > canvas.height &&
      Math.random() > 0.975
    ) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}


/* 开始代码雨 */

setInterval(drawMatrix, 35);


/* 自适应 */

window.addEventListener("resize", () => {

  canvas.width = window.innerWidth;

  canvas.height = window.innerHeight;

});