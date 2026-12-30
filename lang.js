// English or Arabic. The choice stays in this browser; nothing is sent.
const button = document.getElementById("lang");
function show(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  button.textContent = lang === "ar" ? "English" : "العربية";
}
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
show(saved || (navigator.language.startsWith("ar") ? "ar" : "en"));
button.addEventListener("click", () => {
  const next = document.documentElement.lang === "ar" ? "en" : "ar";
  show(next);
  try { localStorage.setItem("lang", next); } catch {}
});
