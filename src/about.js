function createAboutHeading() {
  const h1 = document.createElement("h1");
  h1.textContent = "Our Story";
  return h1;
}

function createAboutDivider() {
  const div = document.createElement("div");
  div.classList.add("divider");
  return div;
}

function createAboutText() {
  const wrapper = document.createElement("div");
  wrapper.classList.add("about-text");

  const p1 = document.createElement("p");
  p1.textContent =
    "Born from a deep love of Chinese culinary tradition, our restaurant opened its doors with one simple mission — to bring the authentic flavors of China to your table. Every recipe we use has been passed down through generations, carefully preserved and lovingly prepared.";

  const p2 = document.createElement("p");
  p2.textContent =
    "Our chefs trained in the heart of China, mastering the art of balance between sweet, sour, salty, and spicy. From the smoky woks of Sichuan to the delicate dim sum parlors of Canton, our menu is a journey across the rich culinary landscape of China.";

  const p3 = document.createElement("p");
  p3.textContent =
    "We believe food is more than nourishment — it is culture, memory, and togetherness. When you sit at our table, you become part of our family. Welcome.";

  wrapper.append(p1, p2, p3);
  return wrapper;
}

function createAboutValues() {
  const wrapper = document.createElement("div");
  wrapper.classList.add("about-values");

  const values = [
    { icon: "🍜", title: "Authenticity", desc: "Every dish follows traditional recipes unchanged for generations." },
    { icon: "🌿", title: "Fresh Ingredients", desc: "We source only the finest local and imported ingredients daily." },
    { icon: "❤️", title: "Made with Love", desc: "Each meal is prepared with care, passion, and deep respect for the craft." },
  ];

  values.forEach(({ icon, title, desc }) => {
    const card = document.createElement("div");
    card.classList.add("value-card");

    const iconEl = document.createElement("span");
    iconEl.classList.add("value-icon");
    iconEl.textContent = icon;

    const titleEl = document.createElement("h3");
    titleEl.textContent = title;

    const descEl = document.createElement("p");
    descEl.textContent = desc;

    card.append(iconEl, titleEl, descEl);
    wrapper.appendChild(card);
  });

  return wrapper;
}

function renderAbout() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const aboutContainer = document.createElement("div");
  aboutContainer.classList.add("about-container");

  aboutContainer.append(
    createAboutHeading(),
    createAboutDivider(),
    createAboutText(),
    createAboutValues()
  );

  content.appendChild(aboutContainer);
}

export { renderAbout };