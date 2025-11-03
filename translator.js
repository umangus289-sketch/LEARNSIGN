const webcam = document.getElementById("webcam");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const outputText = document.getElementById("output-text");

let stream;

// Start webcam
startBtn.addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    webcam.srcObject = stream;
    outputText.textContent = "📹 Webcam started. Show a sign!";
  } catch (err) {
    console.error("Error accessing webcam:", err);
    outputText.textContent = "⚠️ Cannot access webcam!";
  }
});

// Stop webcam
stopBtn.addEventListener("click", () => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    webcam.srcObject = null;
    outputText.textContent = "⏹️ Webcam stopped.";
  }
});

// Placeholder for translation logic
// Later: integrate MediaPipe Hands or TensorFlow.js
