// Guides menu, "See what's new", and labels on links to our own website saying which app, and
// which part of it, they are in. Nothing is fetched, and nothing opens unless it is clicked.
const GUIDES = [
  ["Add a language to Windows 11", "windows-11-language-packs"],
  ["Windows keyboard shortcuts", "windows-keyboard-shortcuts-complete-guide-2026"],
  ["Microsoft Word shortcuts", "microsoft-word-shortcut-keys"],
  ["Four ways to merge PDFs", "4-quick-and-easy-ways-to-merge-pdfs-without-adobe-acrobat"],
  ["Turn a recording into text", "transcribegeek-free-offline-transcription-windows"],
];
const siteLink = (url, place) =>
  !url.startsWith("https://techygeekshome.info/") || url.includes("utm_") ? url :
    url + (url.includes("?") ? "&" : "?") + "utm_source=app&utm_medium=referral&utm_campaign=lingogeek&utm_content=" + place;
const openLink = (url, place) => window.open(siteLink(url, place), "_blank", "noopener");

function showWhatsNew(updated) {
  const b = document.getElementById("btnWhatsNew");
  b.hidden = !updated;
  b.onclick = () => { b.hidden = true; openLink("https://techygeekshome.info/lingogeek/", "whats-new"); };
}

(function () {
  const button = document.getElementById("btnGuides");
  const menu = document.createElement("div");
  menu.className = "guides-menu";
  menu.hidden = true;
  GUIDES.concat([["More guides at techygeekshome.info", ""]]).forEach(([title, slug]) => {
    const item = document.createElement("button");
    item.textContent = title;
    item.onclick = () => { menu.hidden = true; openLink("https://techygeekshome.info/" + (slug && slug + "/"), "guides"); };
    menu.appendChild(item);
  });
  document.body.appendChild(menu);
  button.setAttribute("aria-haspopup", "true");
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    if (menu.hidden) return;
    const b = button.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(b.left, innerWidth - menu.offsetWidth - 8)) + "px";
    menu.style.top = (b.bottom + menu.offsetHeight + 12 < innerHeight ? b.bottom + 4 : b.top - menu.offsetHeight - 4) + "px";
    menu.firstChild.focus();
  });
  document.addEventListener("click", () => { menu.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu.hidden = true; });
})();
