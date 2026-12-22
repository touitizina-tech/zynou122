"use strict";

// À compléter avant la mise en ligne : l'adresse e-mail de l'éditrice du site (mentions légales).
const LEGAL_EMAIL = "";

const CATS = {
  poesie: "Poésie", jeunesse: "Jeunesse", essai: "Essais", collectif: "Ouvrages collectifs",
  arabe: "En arabe", traduction: "Traduction", manuel: "Manuels"
};

// Couvertures : déposer l'image dans images/couvertures/<id>.jpg (avec l'accord de l'éditeur).
// À vérifier avec l'auteur : année de « Braderie » (1990 ou 1991), « Calligrammes » (2005 ou 2006),
// « Memmi » (2009 ou 2010), attribution du « Vampire de Aïn Draham » (une source l'attribue à un autre auteur).
const BOOKS = [
  {id:"braderie", title:"Braderie", sub:"Poèmes pour tous les goûts, un peu passés de mode", year:1991, publisher:"Maison tunisienne de l'édition", cat:"poesie", role:"Auteur"},
  {id:"je-ne-suis-pas-mort", title:"Je ne suis pas mort", sub:"Poésie", year:1996, publisher:"Cérès, Tunis", cat:"poesie", role:"Auteur"},
  {id:"troisieme-recueil", title:"Troisième recueil de poèmes", short:"Troisième recueil (à paraître)", sub:"Titre à confirmer", year:"À paraître", publisher:"", cat:"poesie", role:"Auteur", soon:true, note:"Annoncé comme sous presse au printemps 2026."},
  {id:"maison-abandonnee", title:"L'Aventure de la maison abandonnée", short:"La maison abandonnée", sub:"Littérature de jeunesse", year:2002, publisher:"Cérès Éditions", cat:"jeunesse", role:"Auteur"},
  {id:"inconnu-oeil-de-verre", title:"L'Inconnu à l'œil de verre", sub:"Littérature de jeunesse", year:2003, publisher:"Cérès Éditions", cat:"jeunesse", role:"Auteur"},
  {id:"rocher-dans-la-mer", title:"Le Rocher dans la mer", sub:"Littérature de jeunesse", year:2004, publisher:"Cérès Éditions", cat:"jeunesse", role:"Auteur"},
  {id:"vampire-ain-draham", title:"Le Vampire de Aïn Draham et autres contes", short:"Le Vampire de Aïn Draham", sub:"Collection « Le Miroir d'encre »", year:2008, publisher:"Cérès Éditions", cat:"jeunesse", role:"Auteur"},
  {id:"dante-maarri", title:"Étude comparée de l'Enfer de Dante et de l'Épître du Pardon d'Abu-l-'Alâ al-Ma'arrî", short:"Dante et Al-Ma'arrî", sub:"", year:1999, publisher:"Centre de publication universitaire, Tunis", pages:247, cat:"essai", role:"Auteur", note:"Deuxième édition en 2017."},
  {id:"apollinaire-alcools", title:"Poésie française contemporaine : Apollinaire, Alcools", short:"Apollinaire, Alcools", sub:"", year:2006, publisher:"Centre de publication universitaire, Tunis", pages:191, cat:"essai", role:"Auteur"},
  {id:"litterature-occidentale", title:"Littérature occidentale hors de France", sub:"Les écrivains, les œuvres, commentaires de textes traduits", year:1998, publisher:"Publications de l'ENS, Tunis", cat:"essai", role:"Auteur"},
  {id:"roman-de-renart", title:"Littérature médiévale : le Roman de Renart", short:"Le Roman de Renart", sub:"Branches I, Ia et Ib", year:1998, publisher:"Publications de l'ENS, Tunis", pages:103, cat:"essai", role:"Auteur"},
  {id:"memmi", title:"Individu et communautés dans l'œuvre littéraire d'Albert Memmi", short:"Albert Memmi", sub:"Préface d'Albert Memmi", year:2010, publisher:"L'Harmattan, Paris", pages:178, cat:"essai", role:"Auteur", authors:"Avec Afifa Marzouki"},
  {id:"apollinaire-carrefour", title:"Apollinaire au carrefour des cultures", sub:"", year:1998, publisher:"Publications de l'ENS, Tunis", pages:256, cat:"collectif", role:"Direction d'ouvrage"},
  {id:"calligrammes", title:"Calligrammes de Guillaume Apollinaire ou la Poésie moderne", short:"Calligrammes", sub:"En hommage au professeur Michel Décaudin", year:2005, publisher:"Publications de l'ENS, Tunis", pages:110, cat:"collectif", role:"Direction d'ouvrage"},
  {id:"mallarme", title:"La poétique de Stéphane Mallarmé", short:"Mallarmé", sub:"", year:2002, publisher:"Alif – Les Éditions de la Méditerranée (Tunis) et Maisonneuve et Larose (Paris)", pages:292, cat:"collectif", role:"Direction d'ouvrage", authors:"Avec Kamel Gaha"},
  {id:"adhesion-distanciation", title:"Adhésion et distanciation", sub:"La question du point de vue dans l'œuvre littéraire", year:2006, publisher:"Publications de l'ENS, Tunis", pages:187, cat:"collectif", role:"Direction d'ouvrage"},
  {id:"litterature-et-jeu", title:"Littérature et jeu : des enjeux essentiels", short:"Littérature et jeu", sub:"", year:2013, publisher:"Peter Lang", cat:"collectif", role:"Direction d'ouvrage", note:"Collection « Documents pour l'Histoire des Francophonies »."},
  {id:"narration-ar", title:"مدخل إلى نظرية القصة تحليلا وتطبيقا", short:"Théorie du récit (en arabe)", sub:"Introduction à la narration : analyse et application", year:1985, publisher:"Maison tunisienne de l'édition (Tunis) ; Office des publications universitaires (Alger)", pages:242, cat:"arabe", role:"Auteur", authors:"Avec Jamil Chaker", ar:true, note:"Deuxième édition à Bagdad et à Tunis en 1986."},
  {id:"langues-etrangeres-alecso", title:"دراسة مقارنة حول تدريس اللغات الأجنبية في مرحلة التعليم الأساسي في البلاد العربية", short:"Langues étrangères, ALECSO (en arabe)", sub:"Étude comparée de l'enseignement des langues étrangères dans les pays arabes (partie sur le français)", year:1993, publisher:"ALECSO", pages:101, cat:"arabe", role:"Auteur", authors:"Avec Khemaïes Ben Hamida", ar:true},
  {id:"bedouins", title:"En compagnie des bédouins dans leurs campements et leurs déplacements", short:"Les Bédouins (traduction)", sub:"Essai d'ethnographie bédouine, traduit de l'arabe", year:2010, publisher:"Centre national de traduction, Tunis", pages:358, cat:"traduction", role:"Traduction"},
  {id:"manuel-1", title:"Manuel de français I", short:"Manuels de français I à IV", sub:"Pour les étudiants de première année de l'Institut supérieur de théologie", year:1997, publisher:"Centre national pédagogique, Tunis", pages:117, cat:"manuel", role:"Auteur", authors:"Avec Tahar Meftah"},
  {id:"manuel-2", title:"Manuel de français II", sub:"Pour les étudiants de deuxième année de l'Institut supérieur de théologie", year:1997, publisher:"Centre national pédagogique, Tunis", pages:132, cat:"manuel", role:"Auteur", authors:"Avec Tahar Meftah", hideInMenu:true},
  {id:"manuel-3", title:"Manuel de français III", sub:"Institut supérieur de théologie", year:1998, publisher:"Centre national pédagogique, Tunis", pages:94, cat:"manuel", role:"Auteur", hideInMenu:true},
  {id:"manuel-4", title:"Manuel de français IV", sub:"Institut supérieur de théologie", year:1999, publisher:"Centre national pédagogique, Tunis", pages:57, cat:"manuel", role:"Auteur", hideInMenu:true}
];

const MENU_GROUPS = [
  ["Poésie", ["poesie"]], ["Jeunesse", ["jeunesse"]], ["Essais", ["essai"]],
  ["Ouvrages collectifs", ["collectif"]], ["Arabe, traduction, manuels", ["arabe", "traduction", "manuel"]]
];

let current = "all", query = "", sortBy = "year";
const $ = id => document.getElementById(id);
const yearOf = b => typeof b.year === "number" ? b.year : 9999;
const dirAttr = b => b.ar ? 'dir="rtl" lang="ar"' : "";

/* ---------- Collection ---------- */
function coverHTML(b){
  const img = b.soon ? "" : `<img src="images/couvertures/${b.id}.jpg" alt="Couverture de ${b.title}" loading="lazy" onerror="this.remove()">`;
  return `<span ${dirAttr(b)}>${b.title}</span><small>Couverture à venir</small>${img}`;
}

function filtered(){
  const q = query.trim().toLowerCase();
  const out = BOOKS.filter(b =>
    (current === "all" || b.cat === current) &&
    (!q || [b.title, b.short || "", b.sub, b.publisher, String(b.year), b.authors || ""].join(" ").toLowerCase().includes(q)));
  out.sort(sortBy === "az" ? (a, b) => (a.short || a.title).localeCompare(b.short || b.title, "fr") : (a, b) => yearOf(a) - yearOf(b));
  return out;
}

function render(){
  const items = filtered();
  $("grid").innerHTML = items.length ? items.map(b => `
    <article class="book">
      <button type="button" class="cover" data-id="${b.id}" aria-label="Voir la fiche : ${b.title}">${coverHTML(b)}</button>
      <h3 ${dirAttr(b)}><button type="button" data-id="${b.id}">${b.title}</button></h3>
      <small>${b.year}${b.publisher ? " · " + b.publisher.split(",")[0] : ""}</small>
    </article>`).join("") : "<p>Aucun ouvrage ne correspond à cette recherche.</p>";
  const real = items.filter(b => !b.soon).length, soon = items.length - real;
  $("count").textContent = real + (real > 1 ? " ouvrages" : " ouvrage") + (soon ? " · 1 à paraître" : "");
}

function buildChips(){
  const real = BOOKS.filter(b => !b.soon);
  const total = real.length;
  const entries = [["all", `Tous ${total}`], ...Object.entries(CATS).map(([k, v]) => [k, `${v} ${real.filter(b => b.cat === k).length}`])];
  $("chips").innerHTML = entries.map(([k, v]) =>
    `<button type="button" class="chip" data-cat="${k}" aria-pressed="${k === current}">${v}</button>`).join("");
}

function openBook(id){
  const b = BOOKS.find(x => x.id === id);
  if (!b) return;
  const rows = [["Genre", CATS[b.cat]], ["Rôle", b.role], ["Année", b.year], ["Éditeur", b.publisher], ["Pages", b.pages],
    ["Avec", b.authors ? b.authors.replace("Avec ", "") : ""]]
    .filter(r => r[1]).map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("");
  $("dlgBody").innerHTML = `
    <div class="cover" style="cursor:default">${coverHTML(b)}</div>
    <div>
      <span class="tag">${CATS[b.cat]}</span>
      <h3 id="dlgTitle" ${dirAttr(b)}>${b.title}</h3>
      ${b.sub ? `<p>${b.sub}</p>` : ""}
      <dl>${rows}</dl>
      ${b.note ? `<p>${b.note}</p>` : ""}
      <p><small>Ce site ne vend pas les livres : renseignez-vous auprès de l'éditeur, en librairie ou en bibliothèque universitaire.</small></p>
    </div>`;
  $("dlg").showModal();
}

/* ---------- Menu Œuvres ---------- */
function buildMega(){
  $("mega").innerHTML = MENU_GROUPS.map(([name, cats], i) => {
    const items = BOOKS.filter(b => cats.includes(b.cat) && !b.hideInMenu)
      .map(b => `<li><button type="button" data-id="${b.id}">${b.short || b.title}${typeof b.year === "number" ? " (" + b.year + ")" : ""}</button></li>`).join("");
    const more = i === MENU_GROUPS.length - 1 ? `<li><a href="#oeuvres">Voir toute la collection</a></li>` : "";
    return `<div><h3>${name}</h3><ul>${items}${more}</ul></div>`;
  }).join("");
}

/* ---------- Navigation ---------- */
const site = $("site"), nav = $("nav"), burger = $("burger");
const dds = [...document.querySelectorAll(".dd")];

function closeMenus(){
  dds.forEach(d => { d.setAttribute("aria-expanded", "false"); $(d.getAttribute("aria-controls")).hidden = true; });
  updateHeader();
}
function updateHeader(){
  const open = dds.some(d => d.getAttribute("aria-expanded") === "true") || nav.classList.contains("open");
  site.classList.toggle("solid", open || window.scrollY > 60);
}
dds.forEach(d => d.addEventListener("click", () => {
  const was = d.getAttribute("aria-expanded") === "true";
  closeMenus();
  if (!was){ d.setAttribute("aria-expanded", "true"); $(d.getAttribute("aria-controls")).hidden = false; updateHeader(); }
}));
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  updateHeader();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenus(); });
document.addEventListener("click", e => {
  if (!e.target.closest("#site")) closeMenus();
  else if (e.target.closest(".panel a, nav ul a")) { closeMenus(); nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
});
$("mega").addEventListener("click", e => {
  const b = e.target.closest("[data-id]");
  if (b){ closeMenus(); nav.classList.remove("open"); openBook(b.dataset.id); }
});
window.addEventListener("scroll", updateHeader, {passive:true});

/* ---------- Événements ---------- */
$("chips").addEventListener("click", e => {
  const btn = e.target.closest("[data-cat]");
  if (btn){ current = btn.dataset.cat; buildChips(); render(); }
});
$("q").addEventListener("input", e => { query = e.target.value; render(); });
$("sort").addEventListener("change", e => { sortBy = e.target.value; render(); });
$("grid").addEventListener("click", e => {
  const b = e.target.closest("[data-id]");
  if (b) openBook(b.dataset.id);
});

[["dlg", "dlgClose"], ["ldlg", "ldClose"]].forEach(([d, c]) => {
  $(c).addEventListener("click", () => $(d).close());
  $(d).addEventListener("click", e => { if (e.target === $(d)) $(d).close(); });
});
$("legalOpen").addEventListener("click", () => $("ldlg").showModal());

/* ---------- Mentions légales et pied de page ---------- */
if (LEGAL_EMAIL){
  const a = document.createElement("a");
  a.href = "mailto:" + LEGAL_EMAIL; a.textContent = LEGAL_EMAIL;
  $("legalMail").replaceWith(a);
}
$("year").textContent = "© " + new Date().getFullYear();

buildChips(); render(); buildMega(); updateHeader();

/* Bandeau : si la photo est petite (moins de 1000 px de large), on l'affiche entière sur un fond flou */
(function(){
  const hero = document.querySelector(".hero"), img = hero && hero.querySelector(".fg");
  if (!img) return;
  const check = () => { if (img.naturalWidth && img.naturalWidth < 1000) hero.classList.add("small"); };
  if (img.complete) check(); else img.addEventListener("load", check);
})();
