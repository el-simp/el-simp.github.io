// EDIT ME: your links, gallery and buttons all live here.
// EDIT ME: your links, gallery and buttons all live here.
const LINKS = [
  ["VENMO", "https://venmo.com/u/sirenwins"],
  ["CASHAPP", "https://cash.app/$sirenwins"],
  ["THRONE", "https://throne.com/sirenwins"],
  ["WISHLY", "https://wishly.live/princess"],
  ["YOUPAY", "https://youpay.me/sirenwins"]
];
const HERO = { file: "media/hero.mp4", buttons: [["SEND IT ALL", "https://throne.com/sirenwins"], ["MORE OF ME", "https://x.com/sirenwins"]] };
// One name = a full-width row. Two names in [ ] = side by side.
const GALLERY = [
  ["media/1.jpeg", "media/18.jpeg"],
  "media/23.jpeg",
  ["media/3.mp4", "media/selfie.jpeg"],
  "media/IMG_6491.mov",
  // ["media/25.jpeg", "media/11.jpeg"],
  // "media/8.jpeg",
  ["media/14.jpeg", "media/10.jpeg"],
  // ["media/13.jpeg", "media/14.jpeg"],
  "media/19.jpeg",
  // ["media/16.jpeg", "media/17.jpeg"],
];
const MAIN_LINK = ["PAY ME", "https://throne.com/sirenwins"];
const PAGES = [["home","index.html"],["fund princess","fund.html"],["all links & socials","links.html"],["how to serve","more.html"],["faq","faq.html"]];

const here = location.pathname.split("/").pop() || "index.html";
const nav = PAGES.map(([n,u]) => `<a href="${u}"${u===here?' aria-current="page"':""}>${n}</a>`).join("");
const linkList = LINKS.map(([n,u]) => `<a href="${u}">${n}</a>`).join("");

document.body.insertAdjacentHTML("afterbegin", `
<header><button id="open" aria-label="Open menu" aria-expanded="false">☰</button><a class="name" href="index.html">SIRENÉ WINS.</a></header>
<div id="shade" hidden></div>
<aside id="menu" inert><button id="close" aria-label="Close menu">✕</button><nav>${nav}</nav></aside>`);
document.body.insertAdjacentHTML("beforeend", `
<footer><a class="name" href="index.html">YOU LOSE.</a><nav>${nav}</nav><a class="main" href="${MAIN_LINK[1]}">${MAIN_LINK[0]}</a></footer>`);

const $ = id => document.getElementById(id);
function toggle(open){
  $("menu").classList.toggle("open", open);
  $("menu").inert = !open;
  $("shade").hidden = !open;
  $("open").setAttribute("aria-expanded", open);
  (open ? $("close") : $("open")).focus();
}
$("open").onclick = () => toggle(true);
$("close").onclick = $("shade").onclick = () => toggle(false);
addEventListener("keydown", e => { if (e.key === "Escape" && !$("menu").inert) toggle(false); });

document.querySelectorAll(".links").forEach(el => el.innerHTML = linkList);

// Videos only load and play when they are near the screen.
const watcher = new IntersectionObserver(items => items.forEach(({target, isIntersecting}) => {
  if (isIntersecting) target.play().catch(() => {});
  else target.pause();
}), {rootMargin:"200px 0px"});

// Tap a photo or video to see all of it, full screen.
document.body.insertAdjacentHTML("beforeend", `<dialog id="viewer" aria-label="Full screen view"><button aria-label="Close">✕</button><div></div></dialog>`);
const viewer = $("viewer"), stage = viewer.querySelector("div");
function view(file, video){
  const big = document.createElement(video ? "video" : "img");
  if (video) Object.assign(big, {controls:true, autoplay:true, loop:true, muted:true, playsInline:true});
  else big.alt = "";
  big.src = file;
  stage.replaceChildren(big);
  viewer.showModal();
}
viewer.querySelector("button").onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer || e.target === stage) viewer.close(); };
viewer.onclose = () => stage.replaceChildren();

function media(file){
  const video = /\.(mp4|webm|mov)$/i.test(file);
  const el = document.createElement(video ? "video" : "img");
  if (video) Object.assign(el, {muted:true, loop:true, playsInline:true, preload:"metadata"});
  else Object.assign(el, {alt:"", loading:"lazy", decoding:"async"});
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", "View full screen");
  el.onclick = () => view(file, video);
  el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); view(file, video); } };
  el.onerror = () => {
    const p = document.createElement("div");
    p.className = "empty"; p.textContent = "Add " + file;
    el.replaceWith(p);
  };
  // Remember the real shape so phones can show the whole thing.
  el.addEventListener(video ? "loadedmetadata" : "load", () =>
      el.style.setProperty("--r", video ? el.videoWidth / el.videoHeight : el.naturalWidth / el.naturalHeight));
  el.src = file;
  if (video) watcher.observe(el);
  return el;
}

if ($("hero")) {
  const shot = document.createElement("div");
  shot.id = "shot";
  shot.append(media(HERO.file));
  shot.insertAdjacentHTML("beforeend", `<div class="buttons">${HERO.buttons.map(([n,u])=>`<a href="${u}">${n}</a>`).join("")}</div>`);
  $("hero").append(shot);
  GALLERY.forEach(item => {
    const row = document.createElement("div");
    row.className = "row";
    row.append(...[item].flat().map(media));
    $("gallery").append(row);
  });
}
document.getElementById("gallery")?.insertAdjacentHTML("beforebegin", `<p class="note">Worship Me</p>`);