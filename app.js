// === CONFIG ===
const CLIENT_ID = "1442592762108186675";
const BOT_ICON_URL = "assets/dragon.png";

// Dacă ai server de support separat, pune aici invite-ul lui.
// Dacă nu ai, lasă tot linkul botului (cum ai deja).
const SUPPORT_SERVER_INVITE = "https://discord.com/oauth2/authorize?client_id=1442592762108186675";

// permissions recomandate (poți schimba)
const PERMISSIONS = "277025770560";

// invite link automat (bot + slash commands)
const INVITE_URL =
  `https://discord.com/oauth2/authorize?client_id=${CLIENT_ID}` +
  `&scope=bot%20applications.commands&permissions=${PERMISSIONS}`;

// === ELEMENTS ===
const inviteBtn = document.getElementById("inviteBtn");
const supportBtn = document.getElementById("supportBtn");
const copyInvite = document.getElementById("copyInvite");
const toast = document.getElementById("toast");
const toTop = document.getElementById("toTop");
const year = document.getElementById("year");
const themeBtn = document.getElementById("themeBtn");
const bgGlow = document.querySelector(".bg-glow");

// set links
if (inviteBtn) inviteBtn.href = INVITE_URL;
if (supportBtn) supportBtn.href = SUPPORT_SERVER_INVITE;
if (year) year.textContent = new Date().getFullYear();

// toast helper
let toastTimer = null;
function showToast(msg){
  if(!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove("show"), 1700);
}

// copy invite
copyInvite?.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText(INVITE_URL);
    showToast("Copied invite link ✅");
  }catch{
    showToast("Copy failed ❌ (copy manually)");
  }
});

// copy commands
document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy");
    try{
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    }catch{
      showToast("Copy failed ❌");
    }
  });
});

// scroll to top visibility
window.addEventListener("scroll", () => {
  if(!toTop) return;
  if(window.scrollY > 500) toTop.classList.add("show");
  else toTop.classList.remove("show");
});

toTop?.addEventListener("click", () =>
  window.scrollTo({top:0, behavior:"smooth"})
);

// Glow toggle
let glowOn = true;
themeBtn?.addEventListener("click", () => {
  glowOn = !glowOn;
  if(bgGlow) bgGlow.style.opacity = glowOn ? ".9" : ".35";
  showToast(glowOn ? "Glow ON ✨" : "Glow OFF 🌑");
});

// BONUS: fake “panel buttons” click message (optional, nice)
document.querySelectorAll(".panelBtn").forEach(b=>{
  b.addEventListener("click", ()=>{
    showToast("This is only a website preview 😄 Use the bot panel in Discord.");
  });
});