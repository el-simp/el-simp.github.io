// EDIT ME: your links, gallery and buttons all live here.
const LINKS = [
  ["VENMO", "https://venmo.com/u/sirenwins"],
  ["CASHAPP", "https://cash.app/$sirenwins"],
  ["THRONE", "https://throne.com/sirenwins"],
  ["WISHLY", "https://wishly.live/princess"],
  ["YOUPAY", "https://youpay.me/sirenwins"],
  ["CRYPTO", "crypto.html"]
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
  { pic: "media/exist.jpeg", title: "TO EXIST",  amount: "$50",  link: "https://throne.com/sirenwins/item/c6485812-11ca-459a-933f-59d0c419ec74" },
  { pic: "media/drinks.jpeg", title: "DRINKS", amount: "$60", link: "https://throne.com/sirenwins/item/e87ab8ee-e914-4f46-806b-647b0a625482" },
  { pic: "media/dinner.jpeg", title: "DINNER", amount: "$150", link: "https://throne.com/sirenwins/item/5eaa5a11-9505-435a-9b10-ebecd77a6a8b" },

  { pic: "media/fund-2.jpeg", title: "NAILS",   amount: "$222",  link: "https://throne.com/sirenwins/item/997ea9e1-57d2-4965-a941-39308daf7e5c" },
  { pic: "media/hair.jpeg", title: "HAIR",    amount: "$250", link: "https://throne.com/sirenwins/item/9afd0517-1e63-4958-b0dd-b0b53a249c01" },
  { pic: "media/shopping.mov", title: "SHOPPING", amount: "$777", link: "https://throne.com/sirenwins/item/f343b8a3-ed67-4307-8b99-38f9f77c9601" }
];

// CRYPTO PAGE: paste each wallet address between the quotes.
// Cards with an empty address say "Coming soon".
const WALLETS = [
  { name: "Bitcoin",  network: "Bitcoin",  address: "" },
  { name: "Ethereum", network: "Ethereum", address: "" },
  { name: "USDT",     network: "Tron (TRC-20)", address: "" },
  { name: "Solana",   network: "Solana",   address: "" },
];

// LINKS PAGE: each section has a title and its links: [label, address].
// A link with an empty address "" stays hidden until you add one.
const SECTIONS = [
  { title: "CONTENT + LIVES", links: [
      ["FANSLY", "https://fansly.com/finbrat"],
      ["LOYALFANS", ""],
      ["TWITCH", ""],
      ["SNAPCHAT", ""],
    ]},
  { title: "TELE FOR SIRENSEXUALS 🧸", links: [
      ["Telegram", "https://t.me/sirensexual"],
    ]},
  { title: "MY ONLY TWITTER (X) ACCOUNTS", links: [
      ["main", "https://x.com/sirenwins"],
      ["backup", "https://x.com/findrug"],
      ["bnwo", "https://x.com/narcoticbrat"],
    ]},
  { title: "DISPENSE.", links: [
      ["VENMO (favorite)", "https://venmo.com/u/sirenwins"],
      ["CASHAPP", "https://cash.app/$sirenwins"],
      ["THRONE", "https://throne.com/sirenwins"],
      ["WISHLY", "https://wishly.live/princess"],
      ["CRYPTO", "crypto.html"],
      ["YOUPAY", "https://youpay.me/sirenwins"],
    ], note: `send gift cards to <a href="mailto:findomgod111@gmail.com">findomgod111@gmail.com</a>` },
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
        ${/\.(mp4|webm|mov)$/i.test(pic)
      ? `<video data-src="${pic}" poster="${pic.replace(/\.\w+$/, "-poster.jpg")}" muted loop playsinline preload="none"></video>`
      : `<img src="${pic}" alt="" loading="lazy">`}
        <span>Add ${pic}</span>
      </a>
      <h2>${title}</h2>
      <p>${amount}</p>
      <a class="send" href="${link}" aria-label="Send ${amount} for ${title}">Send</a>
    </article>`).join("");

  // Card videos load and play when they are close to the screen
  $("fund").querySelectorAll("video").forEach(video => {
    video.muted = true;
    watcher.observe(video);
  });

  // If a picture is missing, show its file name instead
  $("fund").querySelectorAll("img").forEach(img => {
    img.onerror = () => img.remove();
  });
}

// Build the crypto wallet list
if ($("wallets")) {
  $("wallets").innerHTML = WALLETS.map(({ name, network, address }) => `
    <section class="wallet">
      <h2>${name}</h2>
      <code>${address.trim() || "Coming soon"}</code>
      ${address.trim() ? `<button type="button" data-address="${address.trim()}">Copy address</button>` : ""}
    </section>`).join("");

  $("wallets").querySelectorAll("button").forEach(btn => {
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.address);
        btn.textContent = "Copied";
      } catch {
        // Copying can be blocked, so highlight the address instead
        getSelection().selectAllChildren(btn.previousElementSibling);
        btn.textContent = "Press and hold to copy";
      }
      setTimeout(() => (btn.textContent = "Copy address"), 2500);
    };
  });
}

// Build the sections on the links page
if ($("hub")) {
  $("hub").innerHTML = SECTIONS.map(({ title, links, note }) => `
    <section>
      <h2>${title}</h2>
      ${links.filter(([, url]) => url).map(([n, url]) => `<a href="${url}">${n}</a>`).join("")}
      ${note ? `<p>${note}</p>` : ""}
    </section>`).join("");
}

// Age gate
let isAdult = false;
try { isAdult = localStorage.getItem("age-ok") === "yes"; } catch {}

if (!isAdult) {
  const gate = document.createElement("dialog");
  gate.id = "age";
  gate.setAttribute("aria-label", "Age check");
  gate.innerHTML = `
    <h2>Are you 18+?</h2>
    <p>This site is for adults only.</p>
    <button type="button" id="age-yes">Yes, I'm 18+</button>
    <a href="https://www.google.com">No, take me out</a>`;
  document.body.append(gate);
  gate.showModal();

  $("age-yes").onclick = () => {
    isAdult = true;
    try { localStorage.setItem("age-ok", "yes"); } catch {}
    gate.close();
  };

  // Keep it open if someone presses Escape
  gate.addEventListener("cancel", e => e.preventDefault());
  gate.addEventListener("close", () => { if (!isAdult) gate.showModal(); });
}
