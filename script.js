const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuPath = document.getElementById("menu-path");
const btn = document.getElementById("btn-toggle");
const btnToggleMobile = document.getElementById("btn-toggle-mobile");

const moonIcon = `
<svg xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    class="w-6 h-6">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 1.992a10 10 0 1 0 9.236 13.838c.341-.82-.476-1.644-1.298-1.31a6.5 6.5 0 0 1-6.864-10.787l.077-.08c.551-.63.113-1.653-.758-1.653h-.266l-.068-.006l-.06-.002z"/>
</svg>
`;

const sunIcon = `
<svg xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    class="w-6 h-6">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 19a1 1 0 0 1 .993.883l.007.117v1a1 1 0 0 1-1.993.117l-.007-.117v-1a1 1 0 0 1 1-1z"/>
    <path d="M18.313 16.91l.094.083l.7.7a1 1 0 0 1-1.32 1.497l-.094-.083l-.7-.7a1 1 0 0 1 1.218-1.567l.102.07z"/>
    <path d="M7.007 16.993a1 1 0 0 1 .083 1.32l-.083.094l-.7.7a1 1 0 0 1-1.497-1.32l.083-.094l.7-.7a1 1 0 0 1 1.414 0z"/>
    <path d="M4 11a1 1 0 0 1 .117 1.993l-.117.007h-1a1 1 0 0 1-.117-1.993l.117-.007h1z"/>
    <path d="M21 11a1 1 0 0 1 .117 1.993l-.117.007h-1a1 1 0 0 1-.117-1.993l.117-.007h1z"/>
    <path d="M6.213 4.81l.094.083l.7.7a1 1 0 0 1-1.32 1.497l-.094-.083l-.7-.7a1 1 0 0 1 1.217-1.567l.102.07z"/>
    <path d="M19.107 4.893a1 1 0 0 1 .083 1.32l-.083.094l-.7.7a1 1 0 0 1-1.497-1.32l.083-.094l.7-.7a1 1 0 0 1 1.414 0z"/>
    <path d="M12 2a1 1 0 0 1 .993.883l.007.117v1a1 1 0 0 1-1.993.117l-.007-.117v-1a1 1 0 0 1 1-1z"/>
    <path d="M12 7a5 5 0 1 1-4.995 5.217l-.005-.217l.005-.217a5 5 0 0 1 4.995-4.783z"/>
</svg>
`;

let isOpen = false;
menuBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  mobileMenu.classList.toggle("hidden");

  if (isOpen) {
    menuPath.setAttribute("d", "M6 6L18 18M18 6L6 18");
  } else {
    menuPath.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
  }
});

btn.innerHTML = moonIcon;

btn.addEventListener("click", () => {
 
  btn.classList.toggle("rotate-360");
  btn.classList.add("scale-110");

  setTimeout(() => {
    btn.classList.remove("scale-110");
  }, 500);

  // toggle dark mode
  document.documentElement.classList.toggle("dark");

  // ganti icon
  if (document.documentElement.classList.contains("dark")) {
    btn.innerHTML = sunIcon;
  } else {
    btn.innerHTML = moonIcon;
  }
});

// darkmode untuk mobile
btnToggleMobile.innerHTML = moonIcon;

btnToggleMobile.addEventListener("click", () => {
  btnToggleMobile.classList.toggle("rotate-360");
  btnToggleMobile.classList.add("scale-110");       

  setTimeout(() => {
    btnToggleMobile.classList.remove("scale-110");
  }, 500);  

  // toggle dark mode
  document.documentElement.classList.toggle("dark");

  // ganti icon
  if (document.documentElement.classList.contains("dark")) {
    btnToggleMobile.innerHTML = sunIcon;
  } else {
    btnToggleMobile.innerHTML = moonIcon;
  }
  })