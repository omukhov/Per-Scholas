const mainEl = document.querySelector("main");
mainEl.style.backgroundColor = "var(--main-bg)";

const h1 = document.createElement("h1");
h1.textContent = "DOM Manipulation";
mainEl.appendChild(h1);

mainEl.classList.add("flex-ctr");

const topMenuEl = document.getElementById("top-menu");
topMenuEl.style.height = "100%";
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";
topMenuEl.classList.add("flex-around");

var menuLinks = [
  { text: "about", href: "/about" },
  {
    text: "catalog",
    href: "#",
    subLinks: [
      { text: "all", href: "/catalog/all" },
      { text: "top selling", href: "/catalog/top" },
      { text: "search", href: "/catalog/search" },
    ],
  },
  {
    text: "orders",
    href: "#",
    subLinks: [
      { text: "new", href: "/orders/new" },
      { text: "pending", href: "/orders/pending" },
      { text: "history", href: "/orders/history" },
    ],
  },
  {
    text: "account",
    href: "#",
    subLinks: [
      { text: "profile", href: "/account/profile" },
      { text: "sign out", href: "/account/signout" },
    ],
  },
];

menuLinks.forEach((link) => {
  const a = document.createElement("a");
  a.href = link.href;
  a.textContent = link.text;
  topMenuEl.appendChild(a);
});

// Get all a links
const topMenuLinks = topMenuEl.querySelectorAll("a");

// Listener for top menu
topMenuEl.addEventListener("click", (e) => {
  e.preventDefault();

  // checking for pressing a
  if (e.target.tagName !== "A") return;
  console.log(e.target.textContent);

  // Remove active class from element of menu
  topMenuLinks.forEach((link) => {
    if (link !== e.target) {
      link.classList.remove("active");
    }
  });

  // Add active class
  e.target.classList.toggle("active");

  // Get link data
  const linkData = menuLinks.find((link) => link.text === e.target.textContent);

  // if link became inactive
  if (!e.target.classList.contains("active")) {
    subMenuEl.style.top = "0";
    return;
  }

  // if active and has subLinks
  if (linkData.subLinks) {
    subMenuEl.style.top = "100%";
    buildSubMenu(linkData.subLinks);
  } else {
    subMenuEl.style.top = "0";

    // Change data in a center page
    mainEl.innerHTML = `<h1>${linkData.text}</h1>`;
  }
});

//function fpr build submenu
function buildSubMenu(sublinks) {
  subMenuEl.innerHTML = "";

  sublinks.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.text;
    subMenuEl.appendChild(a);
  });
}

const subMenuEl = document.querySelector("#sub-menu");

subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";
subMenuEl.classList.add("flex-around");
subMenuEl.style.position = "absolute";
subMenuEl.style.top = "0";

const header = document.querySelector("header");

header.appendChild(subMenuEl);

// Listener for submenu
subMenuEl.addEventListener("click", (e) => {
  e.preventDefault();
  if (e.target.tagName !== "A") return;
  console.log(e.target.textContent);

  subMenuEl.style.top = "0";

  topMenuLinks.forEach((link) => {
    if (link !== e.target) {
      link.classList.remove("active");
    }
  });

  // Get info for h1 in a center page
  mainEl.innerHTML = `<h1>${e.target.textContent}</h1>`;
});
