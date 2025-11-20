
const secret = document.getElementById("secretText991");
secret.style.visibility = "visible";
secret.textContent = "You found me using the DOM!";



const button = document.getElementById("weirdButtonX");
const colorPatch = document.querySelector(".colorPatch-z9");

let clickCount = 0;

button.addEventListener("click", () => {
  clickCount++;

  colorPatch.style.backgroundColor = "#ff77b5";

  button.textContent = clickCount;
});



const box = document.getElementById("box7");

let isLarge = false;

box.addEventListener("mouseenter", () => {
  box.style.borderRadius = "50%";
});

box.addEventListener("mouseleave", () => {
  box.style.borderRadius = "0";
});

box.addEventListener("dblclick", () => {
  if (isLarge) {
    box.style.width = "100px";
    box.style.height = "100px";
  } else {
    box.style.width = "200px";
    box.style.height = "200px";
  }
  isLarge = !isLarge;
});



const input = document.getElementById("decoderInput");
const output = document.getElementById("decodedOutput");

input.addEventListener("input", () => {
  const value = input.value;

  if (value.includes("x") || value.includes("X")) {
    output.textContent = "Forbidden letter detected.";
  } else {
    output.textContent = value;
  }
});



const list = document.getElementById("mysteryList");
const items = Array.from(list.querySelectorAll("li"));

items.forEach((li) => {
  li.addEventListener("click", () => {
    items.forEach(i => {
      i.classList.remove("highlight1", "highlight-l", "highlightI");
    });

    li.classList.add("highlight1");

    let pattern = ["highlight-l", "highlightI"];
    let idx = 0;

    items.forEach(i => {
      if (i !== li) {
        i.classList.add(pattern[idx % pattern.length]);
        idx++;
      }
    });
  });
});



const title = document.getElementById("glitchTitle");

setTimeout(() => {
  title.textContent = "DOM Restored!";
  title.style.color = "#2ecc71";
  title.style.fontSize = "40px";
}, 3000);
