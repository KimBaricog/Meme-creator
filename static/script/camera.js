const video = document.getElementById("video");
const memeCanvas = document.getElementById("memeImage");
const startBtn = document.getElementById("start");
const captureBtn = document.getElementById("capture");

const output = document.getElementById("output");
const input = document.getElementById("input");
const inputContainer = document.getElementById("inputContainer");

const btn = document.getElementById("btn");

let stream;

// Open camera
startBtn.onclick = async () => {
  stream = await navigator.mediaDevices.getUserMedia({ video: true });
  video.srcObject = stream;
};

// Capture photo
captureBtn.onclick = () => {
  if (!video.srcObject) {
    alert("Open the camera first!");
    return;
  } else {
    btn.style.display = "flex";
    captureBtn.style.display = "none";
    startBtn.style.display = "none";
  }

  const ctx = memeCanvas.getContext("2d");

  memeCanvas.width = video.videoWidth;
  memeCanvas.height = video.videoHeight;

  ctx.drawImage(video, 0, 0, memeCanvas.width, memeCanvas.height);

  // Stop camera
  stream.getTracks().forEach((t) => t.stop());

  video.style.display = "none";
  memeCanvas.style.display = "block";
  inputContainer.style.display = "flex";
};

// Update text live
input.addEventListener("input", () => {
  output.textContent = input.value || "Your text here";
});

// Drag text
let isDragging = false;
let offsetX = 0,
  offsetY = 0;

output.addEventListener("mousedown", (e) => {
  isDragging = true;
  offsetX = e.clientX - output.offsetLeft;
  offsetY = e.clientY - output.offsetTop;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    output.style.left = `${e.clientX - offsetX}px`;
    output.style.top = `${e.clientY - offsetY}px`;
  }
});

document.addEventListener("mouseup", () => (isDragging = false));

// DOWNLOAD BUTTON FUNCTION
function download() {
  const finalCanvas = document.createElement("canvas");
  finalCanvas.width = memeCanvas.width;
  finalCanvas.height = memeCanvas.height;

  const ctx = finalCanvas.getContext("2d");

  // Draw image
  ctx.drawImage(memeCanvas, 0, 0);

  // Draw text
  const rect = output.getBoundingClientRect();
  const imgRect = memeCanvas.getBoundingClientRect();

  const textX = rect.left - imgRect.left + rect.width / 2;
  const textY = rect.top - imgRect.top + rect.height / 2;

  ctx.font = "40px Impact";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "white";
  ctx.strokeStyle = "black";
  ctx.lineWidth = 4;

  const lines = output.textContent.split("\n");
  const lineHeight = 45;

  lines.forEach((line, i) => {
    ctx.strokeText(line, textX, textY + i * lineHeight);
    ctx.fillText(line, textX, textY + i * lineHeight);
  });

  // Download
  const link = document.createElement("a");
  link.download = "meme.png";
  link.href = finalCanvas.toDataURL("image/png");
  link.click();
}
