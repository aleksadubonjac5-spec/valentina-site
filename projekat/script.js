function showPresents() {
  document.getElementById("question").classList.add("hidden");
  document.getElementById("presents").classList.remove("hidden");
  showKisses();
}

function showKisses() {
  const kissesContainer = document.getElementById("kisses");
  kissesContainer.classList.remove("hidden");
  kissesContainer.innerHTML = "";

  for (let i = 0; i < 20; i++) {
    const kiss = document.createElement("div");
    kiss.classList.add("kiss");
    kiss.innerText = "💋";

    kiss.style.left = Math.random() * 100 + "vw";
    kiss.style.animationDelay = Math.random() * 0.5 + "s";

    kissesContainer.appendChild(kiss);
  }

  setTimeout(() => {
    kissesContainer.classList.add("hidden");
    kissesContainer.innerHTML = "";
  }, 2000);
}


function showSurprise(choice) {
  document.getElementById("presents").classList.add("hidden");
  document.getElementById("second-present").classList.add("hidden");
  document.getElementById("love-message").classList.add("hidden");

  document.getElementById("surprise").classList.remove("hidden");

  const text = document.getElementById("surprise-text");
  const img = document.getElementById("surprise-img");

  if (choice === 1) {
    text.innerText = "Kao ove ruze moja ljubav za tebe samo raste 🌸";
    img.src = "images/roze.webp";
  }
}

function backToPresents() {
  document.getElementById("surprise").classList.add("hidden");
  document.getElementById("love-message").classList.add("hidden");
  document.getElementById("second-present").classList.add("hidden");

  document.getElementById("presents").classList.remove("hidden");
}


function showNo() {
  document.getElementById("question").classList.add("hidden");
  document.getElementById("no-screen").classList.remove("hidden");
}

function tryAgain() {
  document.getElementById("no-screen").classList.add("hidden");
  document.getElementById("question").classList.remove("hidden");
}
function showMessage() {
  document.getElementById("presents").classList.add("hidden");
  document.getElementById("love-message").classList.remove("hidden");
}
function playSnippet(index) {
  // Stop all other songs first
  for (let i = 0; i < 5; i++) {
    let song = document.getElementById("song" + i);
    song.pause();
    song.currentTime = 0;
  }

  // Play the selected snippet
  document.getElementById("song" + index).play();
}
function showSecondPresent() {
  // Hide everything first
  document.getElementById("presents").classList.add("hidden");
  document.getElementById("surprise").classList.add("hidden");
  document.getElementById("love-message").classList.add("hidden");

  // Show second present
  document.getElementById("second-present").classList.remove("hidden");
}

