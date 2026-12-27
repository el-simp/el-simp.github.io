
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
    ["SEND IT ALL", "fund.html"],
    ["MORE OF ME", "links.html"]
  ]
};

// One name = a full-width row. Two names in [ ] = side by side.
const GALLERY = [
  ["media/1.jpeg", "media/18.jpeg"],
  "media/23-b.jpeg",
  ["media/3.mp4", "media/selfie.jpeg"],
  "media/IMG_6491.mov",
  ["media/14.jpeg", "media/10.jpeg"],
  // ["media/13.jpeg", "media/14.jpeg"],
  "media/19.jpeg",
  // ["media/16.jpeg", "media/17.jpeg"],
];

// FUND PAGE: one line per card. Change the picture, title, amount and link.
//TRIBUTE, PAY MY RENT, SEND FOR MY HAIR, SEND FOR DRINKS, PAY ME TO SHOP, SEND FOR DINNER|
const FUND = [
  { pic: "media/fund-1.jpeg", title: "TRIBUTE",  amount: "$50",  link: "https://throne.com/sirenwins" },
  { pic: "media/fund-2.jpeg", title: "SEND FOR MY NAILS",   amount: "$60",  link: "https://throne.com/sirenwins" },
  { pic: "media/fund-1.jpeg", title: "SEND FOR MY HAIR",    amount: "$150", link: "https://throne.com/sirenwins" },
  { pic: "media/fund-4.jpeg", title: "SEND FOR DRINKS", amount: "$300", link: "https://throne.com/sirenwins" },
  { pic: "media/fund-2.jpeg", title: "PAY ME TO SHOP", amount: "$300", link: "https://throne.com/sirenwins" },
  { pic: "media/fund-1.jpeg", title: "SEND FOR DINNER", amount: "$300", link: "https://throne.com/sirenwins" }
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

document.querySelector(".buttons")?.append(document.querySelector("#hero .links"));

// Build the fund cards
if ($("fund")) {
  $("fund").innerHTML = FUND.map(({ pic, title, amount, link }) => `
    <article class="card">
      <a class="pic" href="${link}" tabindex="-1" aria-hidden="true">
        <img src="${pic}" alt="" loading="lazy">
        <span>Add ${pic}</span>
      </a>
      <h2>${title}</h2>
      <p>${amount}</p>
      <a class="send" href="${link}" aria-label="Send ${amount} for ${title}">Send</a>
    </article>`).join("");

  // If a picture is missing, show its file name instead
  $("fund").querySelectorAll("img").forEach(img => {
    img.onerror = () => img.remove();
  });
}
