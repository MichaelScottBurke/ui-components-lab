const btn = document.querySelector("#smokeBtn");
const out = document.querySelector("#smokeOut");

btn?.addEventListener("click", () => {
  const t = new Date().toLocaleTimeString();
  out.textContent = `Success JS wired correctly. Click at ${t}`;
});