// Panier du site : gardé dans le navigateur, payé en une fois chez Payhip. Produits : clé, nom, prix TTC en centimes, image, genre.
(() => {
const CAISSE = 'https://boutique.tabonnemine.fr/buy?', COLLECTION = 'ZydMp', CAT = {"2mfud": ["Tome 1, Et si on faisait le tour du Soleil ?", 490, "tome_01", "tome"], "8fwil": ["Tome 2, Qui se cache sous les feuilles du jardin ?", 490, "tome_02", "tome"], "hNKUp": ["Tome 3, Où part l’eau quand la flaque disparaît ?", 490, "tome_03", "tome"], "FPa38": ["Tome 4, Comment une graine devient-elle géante ?", 490, "tome_04", "tome"], "eL2jW": ["Tome 5, Qui croque qui dans la forêt ?", 490, "tome_05", "tome"], "DJyeY": ["Tome 6, Qui vit tout au fond de la mer ?", 490, "tome_06", "tome"], "uQonN": ["Tome 7, Où sont passés les dinosaures ?", 490, "tome_07", "tome"], "WGdN0": ["Tome 8, Pourquoi les volcans crachent-ils du feu ?", 490, "tome_08", "tome"], "zkwj6": ["Tome 9, Que se passe-t-il sous ma peau ?", 490, "tome_09", "tome"], "7TVvK": ["Tome 10, Pourquoi on ne peut pas jouer toute la nuit ?", 490, "tome_10", "tome"], "rul2a": ["Tome 11, Pourquoi j’ai des papillons dans le ventre ?", 490, "tome_11", "tome"], "gSIVr": ["Tome 12, Tic-tac, quelle heure est-il ?", 490, "tome_12", "tome"], "6EsS8": ["Tome 13, Où file ma tartine après la dernière bouchée ?", 490, "tome_13", "tome"], "UR3VK": ["Tome 14, Qu’est-ce qu’on met dans une assiette arc-en-ciel ?", 490, "tome_14", "tome"], "LoBsN": ["Tome 15, Pourquoi les carottes donnent-elles de l’énergie ?", 490, "tome_15", "tome"], "Cax6w": ["Tome 16, Qui veut jouer au petit chef dans la cuisine ?", 490, "tome_16", "tome"], "0zQCT": ["Tome 17, Pourquoi le têtard devient-il grenouille ?", 490, "tome_17", "tome"], "1ZnBG": ["Tome 18, Les girafes dorment-elles debout ?", 490, "tome_18", "tome"], "vUkPO": ["Bretagne à colorier", 399, "vignette_15", "autre"], "7KE3t": ["Paris à colorier", 399, "vignette_16", "autre"], "QBdTz": ["Provence à colorier", 399, "vignette_23", "autre"], "ba0eT": ["Alpes à colorier", 399, "vignette_18", "autre"], "hTgG0": ["Pays basque à colorier", 399, "vignette_21", "autre"], "8sJgr": ["Alsace à colorier", 399, "vignette_17", "autre"], "HFmbe": ["Lyon à colorier", 399, "vignette_19", "autre"], "BF7qN": ["Bordeaux à colorier", 399, "vignette_20", "autre"], "wuIqi": ["Villages de France à colorier", 399, "vignette_22", "autre"], "mozVD": ["Riviera à colorier", 399, "vignette_24", "autre"], "JzEWN": ["Le Lapin a perdu sa liste", 690, "vignette_01", "autre"], "0w2z9": ["L’Affaire du gâteau envolé", 1290, "vignette_02", "autre"], "UsoV1": ["Chasse Minute", 1490, "vignette_04", "autre"], "xPnk6": ["Le Dernier Bac", 1290, "vignette_03", "autre"], "mUaD8": ["Le cahier des jours de pluie", 590, "vignette_06", "autre"], "5lN6k": ["À la plage !", 490, "vignette_09", "autre"], "PYM8e": ["Table à jouer", 3900, "vignette_05", "autre"], "XTlvq": ["Six sets pour crêperies", 2900, "vignette_08", "autre"], "v3bIF": ["Le coin des enfants", 2900, "vignette_07", "autre"], "ZydMp": ["La Bande de Pépite, les 18 tomes", 5490, "vignette_25", "autre"]};
const lis = c => { try { return JSON.parse(localStorage.getItem(c)) } catch { return null } };
const garde = (c, v) => { try { localStorage.setItem(c, JSON.stringify(v)) } catch {} };
let liste = (lis('panier') || []).filter(k => CAT[k]), mot = '';
const euros = c => (c / 100).toFixed(2).replace('.', ',').replace(',00', '') + ' €';
const prix = l => l.reduce((s, k) => s + CAT[k][1], 0);
const tome = k => CAT[k][3] === 'tome';

document.body.insertAdjacentHTML('beforeend', `<button type="button" class="btn jaune panier" id="panier" hidden></button>
<dialog id="caisse" aria-labelledby="caisse-titre"><div class="caisse-haut"><h2 id="caisse-titre">Mon panier</h2><button type="button" class="fermer" aria-label="Fermer le panier">×</button></div>
<p class="mot" role="status"></p><ul></ul><div class="caisse-bas"></div></dialog>`);
const bouton = document.getElementById('panier'), d = document.getElementById('caisse'), ul = d.querySelector('ul'), bas = d.querySelector('.caisse-bas'), info = d.querySelector('.mot');

function maj() {
  garde('panier', liste);
  const n = liste.length, total = prix(liste), tomes = liste.filter(tome);
  bouton.hidden = false; bouton.textContent = n ? `Panier (${n}), ${euros(total)}` : 'Panier';
  document.querySelectorAll('[data-k]').forEach(a => a.classList.toggle('mis', liste.includes(a.dataset.k)));
  info.textContent = mot; info.hidden = !mot;
  ul.innerHTML = liste.map(k => `<li><img src="images/${CAT[k][2]}.webp" alt=""><span><b>${CAT[k][0]}</b>PDF, ${euros(CAT[k][1])}</span><button type="button" data-ote="${k}" aria-label="Retirer ${CAT[k][0]}">Retirer</button></li>`).join('');
  bas.innerHTML = n ? (CAT[COLLECTION] && prix(tomes) > CAT[COLLECTION][1] ? `<p>Les 18 tomes ensemble coûtent moins cher : ${euros(CAT[COLLECTION][1])}. <button type="button" data-tout>Prendre la collection</button></p>` : '')
    + `<a class="btn nuit" id="payer" href="${CAISSE + liste.map(k => 'link[]=' + k).join('&')}">Payer ${euros(total)} TTC</a><p class="petit">Paiement sécurisé chez Payhip, par carte ou PayPal. Les PDF arrivent par e-mail.</p>`
    + (lis('caisse') ? '<p>Paiement terminé ? <button type="button" data-vide>Vider le panier</button></p>' : '')
    : '<p>Votre panier est vide.</p>';
}
function ouvre() { maj(); if (!d.open) d.showModal() }
function ajoute(k) {
  mot = '';
  if (tome(k) && liste.includes(COLLECTION)) mot = 'Ce tome est déjà dans la collection.';
  else if (!liste.includes(k)) {
    if (k === COLLECTION && liste.some(tome)) { liste = liste.filter(x => !tome(x)); mot = 'La collection contient les 18 tomes : les tomes seuls ont été retirés.' }
    liste.push(k); garde('caisse', null);
  }
  ouvre();
}
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[data-k]');
  if (a && CAT[a.dataset.k] && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); ajoute(a.dataset.k) }
});
bouton.onclick = () => { mot = ''; ouvre() };
d.onclick = ev => {
  const t = ev.target;
  if (t === d || t.closest('.fermer')) return d.close();
  if (t.dataset.ote) { liste = liste.filter(k => k !== t.dataset.ote); mot = ''; maj(); d.querySelector('.fermer').focus() }
  else if ('tout' in t.dataset) ajoute(COLLECTION);
  else if ('vide' in t.dataset) { liste = []; garde('caisse', null); mot = ''; maj() }
  else if (t.id === 'payer') garde('caisse', 1);
};
const reprend = () => { liste = (lis('panier') || []).filter(k => CAT[k]); maj() };
addEventListener('pageshow', ev => { reprend(); if (ev.persisted) fraiche() }); addEventListener('storage', reprend);
// Page gardée en mémoire par le téléphone : si le site a changé depuis, on charge la nouvelle, une seule fois par version
async function fraiche() {
  try {
    const t = await (await fetch(location.pathname, { cache: 'no-cache' })).text();
    const v = (t.match(/name="version" content="(\w+)"/) || [])[1], ici = document.querySelector('meta[name=version]')?.content;
    if (!v || v === ici || d.open || sessionStorage.getItem('version') === v) return;
    sessionStorage.setItem('version', v); location.replace(location.pathname + '?v=' + v + location.hash);
  } catch {}
}
window.majPanier = maj; maj(); fraiche();
})();
