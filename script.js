const display = document.getElementById("display");
const calculator = document.getElementById("calculator");
const videoContainer = document.getElementById("videoContainer");
const video = document.getElementById("myVideo");

function appendNumber(number) {
  display.value += number;
}

function appendOperator(operator) {
  display.value += " " + operator + " ";
}

function clearDisplay() {
  display.value = "";
}

function calculateResult() {
  try {
    display.value = eval(display.value);
    calculator.classList.add("fade-out");

    setTimeout(() => {
      calculator.style.display = "none";
      videoContainer.style.display = "block";

      // Try fullscreen
      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }

      // Unmute and play
      video.muted = false;
      video.volume = 1.0;
      video.play().catch(err => {
        console.log("Autoplay blocked. Tap the screen to play with sound.");
      });
    }, 1000);
  } catch (error) {
    display.value = "Error";
  }
}