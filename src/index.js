import "./style.css";
import logo from "./images/logo.png";
import { renderHome } from "./Home.js";
import { renderMenu } from "./menu.js";
import { renderAbout } from "./about.js";
// ── HEADER ──
function createLogo() {
  const img = new Image();
  img.src = logo;
  img.alt = "Restaurant Logo";
  img.classList.add("logo");
  return img;
}

function renderHeader() {
  const header = document.querySelector("header");
  header.prepend(createLogo()); // ← prepend puts logo on the far left
}

const btns = document.querySelectorAll(".header-btn");
btns.forEach((button) => {
  if (button.textContent == "Home") {
    button.addEventListener("click", renderHome);
  } else if (button.textContent == "Menu") {
    button.addEventListener("click", renderMenu);
  } else {
    button.addEventListener("click", renderAbout);
  }
});

renderHeader();
renderHome(); // ← runs home by default on load
