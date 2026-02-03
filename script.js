/* const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

// When she clicks YES
yesBtn.addEventListener("click", function () {
  message.textContent = "Yaaay! I love you ❤️"
  mainPhoto.src = "AUFENTHALTSTITEL 2_page-0001";
});

// When she clicks NO
noBtn.addEventListener("click", function () {
  message.textContent = "Wrong answer, try again";
}); */
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const mainPhoto = document.getElementById("mainPhoto");


// YES 💖
yesBtn.addEventListener("click", () => {
  message.textContent = "Yaaay! I love you ❤️";
  mainPhoto.src = "yes.jpg";

  // hearts
  setInterval(createHeart, 300);
});

// NO  — button weg
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 100 - 50;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  mainPhoto.src = "no.jpg";
  message.textContent = "Wrong answer, try again 😜";
});

// hearts 
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3000);
}