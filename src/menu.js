import imgae1 from "./images/image1.png";
import imgae2 from "./images/image2.png";
import imgae3 from "./images/image3.png";

function createMenuHead() {
  const h1 = document.createElement("h1");
  h1.innerHTML = "OUR MENU";
  return h1;
}
function creatParagraph() {
  const p = document.createElement("p");
  p.innerHTML =
    "Every dish on our menu tells a story of ancient culinary traditions passed down through generations. We source only the finest ingredients — from fragrant Sichuan peppercorns to hand-harvested jasmine rice — to bring you an authentic taste of China that warms both the body and the soul.";
  return p;
}
function creatCardfirstMenu() {
  const card = document.createElement("div");
  card.classList.add("card-menu");

  const img1 = new Image();
  img1.src = imgae1;

  const name = document.createElement("h3");
  name.innerHTML = "Kung Pao Chicken";

  const prix = document.createElement("h3");
  prix.innerHTML = "$15";

  const btnBuy = document.createElement("button");
  btnBuy.innerText = "Buy Now";
  card.append(img1, name, prix, btnBuy);
  return card;
}
function creatCardSecndtMenu() {
  const card = document.createElement("div");
  card.classList.add("card-menu");

  const img2 = new Image();
  img2.src = imgae2;

  const name = document.createElement("h3");
  name.innerHTML = "Tonkotsu Ramen";

  const prix = document.createElement("h3");
  prix.innerHTML = "$16";

  const btnBuy = document.createElement("button");
  btnBuy.innerText = "Buy Now";
  card.append(img2, name, prix, btnBuy);
  return card;
}
function creatCardthirdtMenu() {
  const card = document.createElement("div");
  card.classList.add("card-menu");

  const img3 = new Image();
  img3.src = imgae3;

  const name = document.createElement("h3");
  name.innerHTML = "Mapo Tofu";

  const prix = document.createElement("h3");
  prix.innerHTML = "$10";

  const btnBuy = document.createElement("button");
  btnBuy.innerText = "Buy Now";
  card.append(img3, name, prix, btnBuy);
  return card;
}
function renderMenu() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("menu-container");

  const cardsWrapper = document.createElement("div");
  cardsWrapper.classList.add("cards-wrapper");

  cardsWrapper.append(
    creatCardfirstMenu(),
    creatCardSecndtMenu(),
    creatCardthirdtMenu(),
  );

  menuContainer.append(createMenuHead(), creatParagraph(), cardsWrapper);

  content.appendChild(menuContainer);
}

export { renderMenu };
