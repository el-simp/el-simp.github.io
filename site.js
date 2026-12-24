
// EDIT ME: your links, gallery and buttons all live here.
const LINKS = [
  ["VENMO", "https://venmo.com/u/sirenwins"],
  ["CASHAPP", "https://cash.app/$sirenwins"],
  ["THRONE", "https://throne.com/sirenwins"],
  ["WISHLY", "https://wishly.live/princess"],
  ["YOUPAY", "https://youpay.me/sirenwins"]
];

const HERO = {
  file: "media/hero.mp4",
  buttons: [
    ["SEND IT ALL", "https://throne.com/sirenwins"],
    ["MORE OF ME", "https://x.com/sirenwins"]
  ]
};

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

const PAGES = [
  ["home", "index.html"],
  ["fund princess", "fund.html"],
  ["all links & socials", "links.html"],
  ["how to serve", "more.html"],
  ["faq", "faq.html"]
];

const here = location.pathname.split("/").pop() || "index.html";

const nav = PAGES.map(([n, u]) =>
  `<a href="${u}"${u === here ? ' aria-current="page"' : ""}>${n}</a>`
).join("");

const linkList = LINKS.map(([n, u]) =>
  `<a href="${u}">${n}</a>`
).join("");

document.body.insertAdjacentHTML("afterbegin", `
<header>
  <button id="open" aria-label="Open menu" aria-expanded="false">☰</button>
  <a class="name" href="index.html">SIRENÉ WINS.</a>
</header>
<div id="shade" hidden></div>
<aside id="menu" inert>
  <button id="close" aria-label="Close menu">✕</button>
  <nav>${nav}</nav>
</aside>
`);

document.body.insertAdjacentHTML("beforeend", `
<footer>
  <a class="name" href="index.html">YOU LOSE.</a>
  <nav>${nav}</nav>
  <a class="main" href="${MAIN_LINK[1]}">${MAIN_LINK[0]}</a>
</footer>
`);

const $ = id => document.getElementById(id);

function toggle(open) {
  $("menu").classList.toggle("open", open);
  $("menu").inert = !open;
  $("shade").hidden = !open;
  $("open").setAttribute("aria-expanded", open);
  (open ? $("close") : $("open")).focus();
}

$("open").onclick = () => toggle(true);
$("close").onclick = $("shade").onclick = () => toggle(false);

addEventListener("keydown", e => {
  if (e.key === "Escape" && !$("menu").inert) toggle(false);
});

document.querySelectorAll(".links").forEach(el => {
  el.innerHTML = linkList;
});

// Videos load only when they are close to the screen.
// The hero video loads immediately; gallery videos load lazily.
const watcher = new IntersectionObserver(items => {
  items.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) {
      if (!target.dataset.loaded) {
        target.src = target.dataset.src;
        target.dataset.loaded = "true";
        target.load();
      }

      target.play().catch(() => {});
    } else {
      target.pause();
    }
  });
}, { rootMargin: "500px 0px" });

function media(file, priority = false) {
  const video = /\.(mp4|webm|mov)$/i.test(file);
  const el = document.createElement(video ? "video" : "img");

  if (video) {
    Object.assign(el, {
      muted: true,
      loop: true,
      playsInline: true,
      preload: priority ? "auto" : "none"
    });

    if (priority) {
      el.poster = "media/hero-poster.jpg";
    }
  } else {
    Object.assign(el, {
      alt: "",
      loading: "lazy",
      decoding: "async"
    });
  }

  // Images and videos are display-only: no click or keyboard actions.

  el.onerror = () => {
    const p = document.createElement("div");
    p.className = "empty";
    p.textContent = "Add " + file;
    el.replaceWith(p);
  };

  // Remember the real shape so phones can show the whole image or video.
  el.addEventListener(video ? "loadedmetadata" : "load", () => {
    const width = video ? el.videoWidth : el.naturalWidth;
    const height = video ? el.videoHeight : el.naturalHeight;

    if (width && height) {
      el.style.setProperty("--r", width / height);
    }
  });

  if (video) {
    if (priority) {
      el.src = file;
      el.dataset.loaded = "true";
    } else {
      el.dataset.src = file;
    }

    watcher.observe(el);
  } else {
    el.src = file;
  }

  return el;
}

if ($("hero")) {
  const shot = document.createElement("div");
  shot.id = "shot";

  // Load the main hero video with priority.
  shot.append(media(HERO.file, true));

  shot.insertAdjacentHTML("beforeend", `
    <div class="buttons">
      ${HERO.buttons.map(([n, u]) =>
        `<a href="${u}">${n}</a>`
      ).join("")}
    </div>
  `);

  $("hero").append(shot);

  GALLERY.forEach(item => {
    const row = document.createElement("div");
    row.className = "row";
    row.append(...[item].flat().map(file => media(file)));
    $("gallery").append(row);
  });
}

document.getElementById("gallery")?.insertAdjacentHTML(
  "beforebegin",
  `<p class="note">Worship Me</p>`
);
