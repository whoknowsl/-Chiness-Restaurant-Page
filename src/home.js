
import img1 from "./images/background-img.jpg";


// ── CONTENT ──
function createImage() {
  const img = new Image();
  img.src = img1;
  img.alt = "Chinese cuisine";
  img.classList.add("content-img");
  return img;
}
function createTagLine() {
  const tag = document.createElement("span");
  tag.classList.add("tag-line");
  tag.textContent = "✦ Authentic Chinese Cuisine ✦";
  return tag;
}

function createHeading() {
  const h1 = document.createElement("h1");
  h1.innerHTML = "Where Every Bite <br/> Tells a Story";
  return h1;
}

function createDivider() {
  const div = document.createElement("div");
  div.classList.add("divider");
  return div;
}

function createParagraph() {
  const p = document.createElement("p");
  p.textContent =
    "Rooted in centuries of culinary tradition, our kitchen brings the soul of China to your table. Each dish is prepared with time-honored recipes passed down through generations, where the harmony of flavors reflects the ancient philosophy of balance and wholeness. Come, sit, and let the aromas of the East tell their story.";
  return p;
}

function createButtons() {
  const contentBtn = document.createElement("div");
  contentBtn.classList.add("contentBtn");

  const btn1 = document.createElement("button");
  btn1.classList.add("btnContent");
  btn1.textContent = "Order Now";

  const btn2 = document.createElement("button");
  btn2.classList.add("btnContent", "outline");
  btn2.textContent = "Explore Our Menu";

  contentBtn.append(btn1, btn2);
  return contentBtn;
}

function createWelcomePara() {
  const welcomePara = document.createElement("div");
  welcomePara.classList.add("welcomePara");

  welcomePara.append(
    createTagLine(),
    createHeading(),
    createDivider(),
    createParagraph(),
    createButtons(),
  );

  return welcomePara;
}

function renderHome() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const container = document.createElement("div");
  container.classList.add("container");

  container.append(createWelcomePara(), createImage()); // ← both inside container
  content.appendChild(container);
}
export {renderHome};