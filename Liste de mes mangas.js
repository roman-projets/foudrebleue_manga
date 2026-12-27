function reload(re) {
    if (re === "rechargement") {
        location.reload();
    }
}

const backToTop = document.getElementById("retour_top");
const backToBottom = document.getElementById("retour_bottom");

function updateScrollButtons() {
    const scrollY = window.scrollY;
    const enBas = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 20;

    if (backToTop) {
        backToTop.classList.toggle("visible", scrollY > 710);
    }

    if (backToBottom) {
        backToBottom.classList.toggle("visible", scrollY > 710 && !enBas);
    }
}

backToTop?.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

backToBottom?.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", updateScrollButtons, { passive: true });
window.addEventListener("resize", updateScrollButtons, { passive: true });
updateScrollButtons();

let menuMobileOuvert = false;
let menuDesktopOuvert = false;

function menu() {
    const menuEl = document.getElementById("menu");
    const menuBtn = document.querySelector(".menu-btn");
    if (!menuEl || !menuBtn) return;

    if (!menuMobileOuvert) {
        menuEl.style.display = "flex";
        menuBtn.src = "Croix.svg";
        menuMobileOuvert = true;
    } else {
        menuEl.style.display = "none";
        menuBtn.src = "Menu.svg";
        menuMobileOuvert = false;
    }
}

function menu_pc() {
    const menuEl = document.getElementById("menu_ordi");
    const arrow = document.getElementById("rotation1");
    if (!menuEl) return;

    if (!menuDesktopOuvert) {
        menuEl.style.display = "flex";
        if (arrow) arrow.style.transform = "rotate(180deg)";
        menuDesktopOuvert = true;
    } else {
        menuEl.style.display = "none";
        if (arrow) arrow.style.transform = "rotate(0deg)";
        menuDesktopOuvert = false;
    }
}

function deploye(titre) {
    const chevron = titre.querySelector(".developpe_manga");
    const liste = titre.parentElement?.querySelector(".liste-tomes");
    const plus = liste?.querySelector(".masquer");

    plus?.classList.toggle("ouvert");
    chevron?.classList.toggle("rotation");
}

let etatCourant = "all";
let absentsActif = false;
let favorisActif = false;

function filterMangas(etat, bouton) {
    etatCourant = etat;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    bouton?.classList.add("active");
    appliquerFiltres();
}


function actualiserSeparateurs() {
    const elements = document.querySelectorAll(".info_manga, .separator");

    let mangaVisiblePrecedent = false;
    let separateurEnAttente = null;

    // Masquer tous les séparateurs avant de recalculer leur affichage
    document.querySelectorAll(".separator").forEach(separateur => {
        separateur.style.display = "none";
    });

    elements.forEach(element => {
        if (element.classList.contains("separator")) {
            if (mangaVisiblePrecedent && !separateurEnAttente) {
                separateurEnAttente = element;
            }
        } else if (element.classList.contains("info_manga")) {
            if (element.style.display !== "none") {

                // Afficher un seul séparateur entre deux mangas visibles
                if (mangaVisiblePrecedent && separateurEnAttente) {
                    separateurEnAttente.style.display = "";
                }

                mangaVisiblePrecedent = true;
                separateurEnAttente = null;
            }
        }
    });
}

function appliquerFiltres() {
    const vendre = document.getElementById("FilterVendre")?.value || "";
    const lettre = document.getElementById("FilterLetter")?.value || "";
    const type = document.getElementById("typeFilter")?.value || "";
    const edition = document.getElementById("editionFilter")?.value || "";
    const recherche = normaliserTexte(document.getElementById("searchFilter")?.value || "");


    // Gestion temporaire des mangas dépliables pendant le filtrage
    const filtrageActif =
        etatCourant !== "all" ||
        absentsActif ||
        favorisActif ||
        vendre !== "" ||
        lettre !== "" ||
        type !== "" ||
        edition !== "" ||
        recherche !== "";

    document.querySelectorAll(".masquer").forEach(bloc => {
        if (filtrageActif) {

            // Mémoriser l'état initial une seule fois
            if (!bloc.hasAttribute("data-etat-avant-filtre")) {
                bloc.dataset.etatAvantFiltre =
                    bloc.classList.contains("ouvert") ? "ouvert" : "ferme";
            }

            // Déplier temporairement le bloc
            bloc.classList.add("ouvert");

        } else if (bloc.hasAttribute("data-etat-avant-filtre")) {

            // Restaurer l'état initial après suppression des filtres
            if (bloc.dataset.etatAvantFiltre === "ferme") {
                bloc.classList.remove("ouvert");
            } else {
                bloc.classList.add("ouvert");
            }

            bloc.removeAttribute("data-etat-avant-filtre");
        }
    });


    document.querySelectorAll(".info_manga").forEach(manga => {
        const matchFavoris = !favorisActif || manga.dataset.favoris === "oui";
        const matchType = !type || manga.dataset.type === type;
        const matchEdition = !edition || manga.dataset.edition === edition;

        const section = manga.closest(".section_manga");
        const matchLettre =
            !lettre ||
            (section && normaliserTexte(section.dataset.letter || "") === normaliserTexte(lettre));

        const titreEl = manga.querySelector("h2");
        const titre = normaliserTexte(titreEl ? titreEl.textContent : "");
        const matchRecherche = !recherche || titre.includes(recherche);

        const matchVendre = !vendre || manga.querySelector(".filigrane") !== null;

        let matchEtat = false;
        manga.querySelectorAll(".align").forEach(tome => {
            const status = tome.dataset.status;
            const matchAbsents = !absentsActif || tome.dataset.possession === "prete";
            const visible = (etatCourant === "all" || status === etatCourant) && matchAbsents;

            tome.style.display = visible ? "" : "none";
            if (visible) {
                matchEtat = true;
            }
        });

        manga.style.display =
            (matchType && matchEdition && matchLettre && matchRecherche && matchEtat && matchFavoris && matchVendre)
                ? ""
                : "none";
    });

    document.querySelectorAll(".section_manga").forEach(section => {
        const mangasVisibles = Array.from(section.querySelectorAll(".info_manga"))
            .filter(m => m.style.display !== "none");

        section.style.display = mangasVisibles.length ? "" : "none";
    });

    document.querySelectorAll(".status-group").forEach(group => {
        group.style.display =
            (etatCourant === "all" || group.dataset.status === etatCourant)
                ? ""
                : "none";
    });

    const totalMangasVisibles = Array.from(document.querySelectorAll(".info_manga"))
        .filter(m => m.style.display !== "none").length;

    const aucunResultat = document.getElementById("aucunResultat");
    if (aucunResultat) {
        aucunResultat.style.display = totalMangasVisibles ? "none" : "block";
    }
    actualiserSeparateurs();
    compteurMangas();
}

function compteurMangas() {
    let total = 0;
    let lus = 0;
    let enCours = 0;
    let aLire = 0;
    let series = 0;

    document.querySelectorAll(".info_manga").forEach(manga => {
        if (manga.style.display !== "none") {
            series++;

            manga.querySelectorAll(".align").forEach(tome => {
                if (tome.style.display !== "none") {
                    total++;
                    const status = tome.dataset.status;

                    if (status === "lu") lus++;
                    else if (status === "en-cours") enCours++;
                    else if (status === "a-lire") aLire++;
                }
            });
        }
    });

    const compteurEl = document.getElementById("compteur");
    if (compteurEl) {
        compteurEl.innerHTML =
            `📚 ${total} Tomes <br> 📔 ${series} séries <br> ✔️ ${lus} Lus <br> 🔄 ${enCours} En cours <br> 📖 ${aLire} À lire`;
    }

    console.log({ total, lus, enCours, aLire, series });
}

document.getElementById("favoris")?.addEventListener("click", (e) => {
    favorisActif = !favorisActif;
    e.currentTarget.classList.toggle("actif");
    appliquerFiltres();
});

document.getElementById("absents")?.addEventListener("click", (e) => {
    absentsActif = !absentsActif;
    e.currentTarget.classList.toggle("actif");
    appliquerFiltres();
});

function normaliserTexte(texte = "") {
    return String(texte)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

document.addEventListener("DOMContentLoaded", () => {
    appliquerFiltres();
});

// Réinitialisation des filtres au chargement de la page
window.addEventListener("pageshow", () => {

    const filtres = [
        "FilterLetter",
        "typeFilter",
        "editionFilter",
        "FilterVendre"
    ];

    filtres.forEach(id => {
        const filtre = document.getElementById(id);

        if (filtre) {
            filtre.selectedIndex = 0;
        }
    });

    // Réinitialisation des états des filtres
    etatCourant = "all";
    favorisActif = false;
    absentsActif = false;

    document.getElementById("favoris")?.classList.remove("actif");
    document.getElementById("absents")?.classList.remove("actif");

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector('.filter-btn[onclick*="all"]')
        ?.classList.add("active");

    appliquerFiltres();
});