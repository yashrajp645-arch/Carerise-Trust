document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Track clicks on the donation area. After adding your Meta Pixel ID,
// uncomment the Pixel code in index.html to send this custom event.
document.querySelectorAll('a[href="#donate"]').forEach(link => {
  link.addEventListener("click", () => {
    if (typeof fbq === "function") fbq("trackCustom", "DonateIntent");
  });
});
