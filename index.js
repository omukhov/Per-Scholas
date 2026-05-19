


// Part 1
const mainEl = document.querySelector('main');
mainEl.style.backgroundColor = 'var(--main-bg)';


const h1 = document.createElement('h1');
h1.textContent = 'DOM Manipulation';
mainEl.appendChild(h1);

mainEl.classList.add('flex-ctr');

// Part 2
const topMenuEl = document.getElementById('top-menu');
topMenuEl.style.height = '100%';
topMenuEl.style.backgroundColor = 'var(--top-menu-bg)';
topMenuEl.classList.add('flex-around');

// Part 3
// Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
];

menuLinks.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.text;
    topMenuEl.appendChild(a);
})
