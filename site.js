const content = window.storyContent;
const art = window.storyArt;

function appendParagraphs(container, paragraphs) {
  for (const text of paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    container.append(paragraph);
  }
}

function loadArt(figure, entry) {
  if (!entry?.src) return;

  const image = new Image();
  image.alt = entry.alt;
  image.decoding = "async";
  image.addEventListener("load", () => {
    figure.replaceChildren(image);
    figure.classList.add("has-art");
    if (entry.shape === "circle") figure.classList.add("portrait-circle");
    if (entry.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = entry.caption;
      figure.append(caption);
      figure.classList.add("has-caption");
    }
  }, { once: true });
  image.src = entry.src;
}

if (content.title.trim()) {
  document.title = content.title;
  document.querySelector("[data-brand]").textContent = content.title;
  document.querySelector("#hero-heading").textContent = content.title;
}
document.querySelector("#tagline").textContent = content.tagline;
document.querySelector("#author-name").textContent = content.author.name;
document.querySelector("#author-romanized-name").textContent = content.author.romanizedName;
document.querySelector("#author-bio").textContent = content.author.bio;
for (const section of document.querySelectorAll("[data-copy]")) {
  appendParagraphs(section, content[section.dataset.copy]);
}
for (const figure of document.querySelectorAll("[data-art]")) {
  loadArt(figure, art[figure.dataset.art]);
}

const tabList = document.querySelector("#character-tabs");
const panelList = document.querySelector("#character-panels");
const tabs = [];
const panels = [];

function selectCharacter(index, focus = false) {
  for (const [position, tab] of tabs.entries()) {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  }
  if (focus) tabs[index].focus();
}

for (const [index, character] of content.characters.entries()) {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.id = `tab-${character.id}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", `panel-${character.id}`);
  tab.textContent = character.shortName;
  tab.addEventListener("click", () => selectCharacter(index));
  tabs.push(tab);
  tabList.append(tab);

  const panel = document.createElement("article");
  panel.className = "character-panel";
  panel.dataset.character = character.id;
  panel.id = `panel-${character.id}`;
  panel.tabIndex = 0;
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.innerHTML = `
    <figure class="art portrait">
      <div class="portrait-frame" aria-hidden="true"><span>✦</span></div>
      <figcaption><span>角色圖片</span><small>還在做</small></figcaption>
    </figure>
    <div class="character-copy">
      <p class="character-subtitle"></p>
      <h3></h3>
      <div class="prose"></div>
    </div>`;
  panel.querySelector("h3").textContent = character.name;
  panel.querySelector(".character-subtitle").textContent = character.subtitle;
  appendParagraphs(panel.querySelector(".prose"), character.body);
  loadArt(panel.querySelector(".portrait"), art[character.id]);
  panels.push(panel);
  panelList.append(panel);
}
selectCharacter(0);

tabList.addEventListener("keydown", (event) => {
  const index = tabs.indexOf(event.target);
  if (index === -1) return;
  const nextIndex = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (nextIndex === undefined) return;
  event.preventDefault();
  selectCharacter(nextIndex, true);
});

const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu");
const nav = document.querySelector("#site-nav");
const mobile = matchMedia("(max-width: 44rem)");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}

header.classList.add("menu-ready");
menu.hidden = false;
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
});
header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobile.matches) return;
  closeMenu();
  const target = document.querySelector(link.hash);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
});
mobile.addEventListener("change", closeMenu);

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".section-heading").forEach((heading) => observer.observe(heading));
}
