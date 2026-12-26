const bouton = document.getElementById("lang");
const textes = [...document.querySelectorAll("[data-fr]")];
textes.forEach(el => el.dataset.en = el.textContent);

function changer(langue) {
  textes.forEach(el => el.textContent = el.dataset[langue]);
  document.documentElement.lang = langue;
  bouton.textContent = langue === "en" ? "Français" : "English";
  try { localStorage.setItem("langue", langue); } catch {}
}
bouton.onclick = () => changer(document.documentElement.lang === "en" ? "fr" : "en");
try { if (localStorage.getItem("langue") === "fr") changer("fr"); } catch {}

// Filtres des projets
const boutons = document.querySelectorAll("#filtres button");
boutons.forEach(b => b.onclick = () => {
  boutons.forEach(x => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll("article").forEach(a => a.hidden = b.dataset.f !== "all" && a.dataset.cat !== b.dataset.f);
});

// Barre de progression et menu actif
const liens = [...document.querySelectorAll(".liens a")];
function suivre() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("progres").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  let actuel;
  liens.forEach(a => {
    if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight / 3) actuel = a;
  });
  if (max > 0 && scrollY >= max - 2) actuel = liens.at(-1);
  liens.forEach(a => a.classList.toggle("actif", a === actuel));
}
addEventListener("scroll", suivre, { passive: true });
suivre();

// Terminal
const cmd = document.getElementById("cmd");
const sortie = document.getElementById("sortie");
const reponses = {
  help: ["Commands: whoami, ls, skills, contact, clear", "Commandes : whoami, ls, skills, contact, clear"],
  whoami: ["Epitech student, curious about cybersecurity, robotics and games.", "Étudiante à Epitech, attirée par la cybersécurité, la robotique et les jeux."],
  ls: ["lain-os  hyprland-rice  duck-hunt  my_ls  my_printf  my_sudo", "lain-os  hyprland-rice  duck-hunt  my_ls  my_printf  my_sudo"],
  skills: ["C, C#, Python, SQL. Learning Rust and regex.", "C, C#, Python, SQL. J’apprends Rust et les regex."],
  contact: ["See the Contact section below.", "Voir la section Contact ci-dessous."]
};
cmd.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const c = cmd.value.trim().toLowerCase();
  cmd.value = "";
  if (c === "clear") { sortie.textContent = ""; return; }
  if (!c) return;
  const i = document.documentElement.lang === "fr" ? 1 : 0;
  const r = Object.hasOwn(reponses, c) ? reponses[c][i] : ["Unknown command. Try help.", "Commande inconnue. Essaie help."][i];
  sortie.textContent += `$ ${c}\n${r}\n`;
  sortie.scrollTop = sortie.scrollHeight;
});

// Thème clair / sombre
document.getElementById("theme").onclick = () => {
  const r = document.documentElement;
  r.dataset.theme = r.dataset.theme === "light" ? "dark" : "light";
  try { localStorage.setItem("theme", r.dataset.theme); } catch {}
};
try { document.documentElement.dataset.theme = localStorage.getItem("theme") || "dark"; } catch {}

// Apparition des sections au défilement
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const vue = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("cache"); vue.unobserve(e.target); }
  }));
  document.querySelectorAll("main section").forEach(s => { s.classList.add("cache"); vue.observe(s); });
}

// Raccourcis du terminal (et historique avec les flèches)
document.querySelectorAll("#raccourcis button").forEach(b => b.onclick = () => {
  cmd.value = b.textContent;
  cmd.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
});
const historique = [];
let position = 0;
cmd.addEventListener("keydown", e => {
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
  e.preventDefault();
  position = Math.max(0, Math.min(historique.length, position + (e.key === "ArrowUp" ? -1 : 1)));
  cmd.value = historique[position] || "";
});
cmd.addEventListener("keydown", e => {
  if (e.key === "Enter" && cmd.value.trim()) position = historique.push(cmd.value.trim());
}, true);

// Copier l'e-mail
document.getElementById("copier").onclick = async () => {
  const etat = document.getElementById("etat");
  const email = "depaepelea07@gmail.com";
  const fr = document.documentElement.lang === "fr";
  try { await navigator.clipboard.writeText(email); etat.textContent = fr ? "E-mail copié." : "Email copied."; }
  catch { etat.textContent = email; }
};

// Ouvrir et fermer le terminal
const fenetre = document.getElementById("terminal");
const ouvrir = document.getElementById("ouvrir");
function montrer(oui) {
  fenetre.hidden = !oui;
  ouvrir.setAttribute("aria-expanded", oui);
  (oui ? cmd : ouvrir).focus();
}
ouvrir.onclick = () => montrer(fenetre.hidden);
document.getElementById("fermer").onclick = () => montrer(false);
fenetre.addEventListener("keydown", e => { if (e.key === "Escape") montrer(false); });
