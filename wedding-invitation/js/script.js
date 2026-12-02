/* Change the date here when reusing this invitation. Edit visible wording in index.html. */
const weddingData = { date: "2026-07-04T00:00:00", musicStartsOnOpen: true };
const floralMarks = ["🏵️","🌿","🌼","🌿","🏵️","🌿","🌼","🌿","🏵️","🌿","🌼","🌿","🏵️","🌿","🌼","🌿","🏵️","🌿"];
document.querySelectorAll(".floral-drift").forEach((container) => {
  container.innerHTML = floralMarks.map((mark) => `<span>${mark}</span>`).join("");
});
const cover = document.getElementById("invitationCover");
const page = document.getElementById("invitationPage");
const openButton = document.getElementById("openInvitation");
const audio = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");
const revealButton = document.getElementById("revealCountdown");
openButton.addEventListener("click", async () => {
  cover.hidden = true;
  page.hidden = false;
  window.scrollTo({ top: 0, behavior: "instant" });
  if (weddingData.musicStartsOnOpen) {
    try { await audio.play(); musicButton.classList.remove("is-muted"); musicButton.setAttribute("aria-label","Pause background music"); }
    catch { musicButton.classList.add("is-muted"); musicButton.setAttribute("aria-label","Play background music"); }
  }
});
musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    try { await audio.play(); musicButton.classList.remove("is-muted"); musicButton.setAttribute("aria-label","Pause background music"); }
    catch { musicButton.classList.add("is-muted"); }
  } else { audio.pause(); musicButton.classList.add("is-muted"); musicButton.setAttribute("aria-label","Play background music"); }
});
function getCountdownParts(targetDate) {
  const remaining = Math.max(0, targetDate.getTime() - Date.now());
  const seconds = Math.floor(remaining / 1000);
  return [["DAYS",Math.floor(seconds/86400)],["HOURS",Math.floor((seconds%86400)/3600)],["MINUTES",Math.floor((seconds%3600)/60)],["SECONDS",seconds%60]];
}
revealButton.addEventListener("click", () => {
  const parts = getCountdownParts(new Date(weddingData.date));
  revealButton.classList.add("scratch-card--revealed");
  revealButton.setAttribute("aria-label","Countdown revealed");
  revealButton.innerHTML = `<span class="countdown-grid" aria-live="polite">${parts.map(([label,value]) => `<span class="countdown-unit"><strong>${String(value).padStart(2,"0")}</strong><small>${label}</small></span>`).join("")}</span>`;
});