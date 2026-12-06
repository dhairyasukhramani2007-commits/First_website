const button = document.getElementById("actionBtn");
const statusText = document.getElementById("statusText");
let clicks = 0;

button.addEventListener("click", () => {
  clicks++;
  statusText.textContent = `JavaScript is working! Button clicked ${clicks} time${clicks === 1 ? "" : "s"}.`;
});