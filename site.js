// EDIT ME: your links, gallery and buttons all live here.
const LINKS = [
  ["Venmo", "https://venmo.com/u/YOUR_NAME"],
  ["Apple Pay", "#"],
  ["X", "https://x.com/YOUR_NAME"],
  ["Instagram", "https://instagram.com/YOUR_NAME"],
  ["Twitch", "https://twitch.tv/YOUR_NAME"]
];
const HERO = { file: "media/hero.mp4", buttons: [["SEND", "#"], ["more of ME", "#"]] };
// One name = a full-width row. Two names in [ ] = side by side.
const GALLERY = [
  ["media/1.jpeg", "media/7.jpeg"],
  "media/3.mp4",
  ["media/6.jpeg", "media/12.jpeg"],
  "media/4.jpeg",
  ["media/5.jpeg", "media/11.jpeg"],
  "media/8.jpeg",
  ["media/11.jpeg", "media/10.jpeg"],
];
const MAIN_LINK = ["My main link", "#"];
const PAGES = [["Home","index.html"],["About Me","about.html"],["Links","links.html"],["FAQ","faq.html"],["My Socials","socials.html"],["More Content","more.html"]];

const here = location.pathname.split("/").pop() || "index.html";
const nav = PAGES.map(([n,u]) => `<a href="${u}"${u===here?' aria-current="page"':""}>${n}</a>`).join("");
const linkList = LINKS.map(([n,u]) => `<a href="${u}">${n}</a>`).join("");

document.body.insertAdjacentHTML("afterbegin", `
<header><button id="open" aria-label="Open menu" aria-expanded="false">☰</button><a class="name" href="index.html">sirené</a></header>
<div id="shade" hidden></div>
<aside id="menu" inert><button id="close" aria-label="Close menu">✕</button><nav>${nav}</nav></aside>`);
document.body.insertAdjacentHTML("beforeend", `
<footer><a class="name" href="index.html">sirené</a><nav>${nav}</nav><a class="main" href="${MAIN_LINK[1]}">${MAIN_LINK[0]}</a></footer>`);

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

// Videos only load and play when they are near the screen (saves phone data).
const watcher = new IntersectionObserver(items => items.forEach(({target, isIntersecting}) => {
  if (isIntersecting) target.play().catch(() => {});
  else target.pause();
}), {rootMargin:"200px 0px"});
function media(file){
  const video = /\.(mp4|webm|mov)$/i.test(file);
  const el = document.createElement(video ? "video" : "img");
  if (video) Object.assign(el, {muted:true, loop:true, playsInline:true, preload:"none"});
  else Object.assign(el, {alt:"", loading:"lazy", decoding:"async"});
  el.onerror = () => {
    const p = document.createElement("div");
    p.className = "empty"; p.textContent = "Add " + file;
    el.replaceWith(p);
  };
  el.src = file;
  if (video) watcher.observe(el);
  return el;
}
if ($("hero")) {
  $("hero").append(media(HERO.file));
  $("hero").insertAdjacentHTML("beforeend", `<div class="buttons">${HERO.buttons.map(([n,u])=>`<a href="${u}">${n}</a>`).join("")}</div>`);
  GALLERY.forEach(item => {
    const row = document.createElement("div");
    row.className = "row";
    row.append(...[item].flat().map(media));
    $("gallery").append(row);
  });
}
