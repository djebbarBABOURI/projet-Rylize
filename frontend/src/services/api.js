// Petit client HTTP : JSON en entrée/sortie et erreurs lisibles (message renvoyé par l'API)

const MSG_INDISPONIBLE = "Le serveur est momentanément indisponible (il est peut-être en train de démarrer). Réessayez dans quelques instants.";
const MSG_TROP_DE_REQUETES = "Trop de requêtes en peu de temps. Patientez quelques secondes puis réessayez.";
const MSG_RESEAU = "Impossible de joindre le serveur. Vérifiez votre connexion internet.";

// Messages affichés quand la réponse ne vient pas de notre API (page HTML d'un hébergeur, par exemple)
const MESSAGES_STATUT = { 429: MSG_TROP_DE_REQUETES, 502: MSG_INDISPONIBLE, 503: MSG_INDISPONIBLE, 504: MSG_INDISPONIBLE };
const STATUTS_TEMPORAIRES = Object.keys(MESSAGES_STATUT).map(Number);

// Un hébergeur gratuit met un serveur inactif en veille : le réveil peut prendre une trentaine de secondes.
// Les lectures (GET) sont donc rejouées avec un délai croissant (~30 s au total) avant d'abandonner.
const DELAIS_NOUVEL_ESSAI = [1000, 2000, 4000, 8000, 15000];
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const lireJson = async (res) => {
    try {
        return await res.json();
    } catch {
        return null; // réponse sans corps JSON (page HTML, corps vide...)
    }
};

const requete = async (url, { method = "GET", body } = {}) => {
    url = url.replace(/\/(\?|$)/, "$1");
    // Seules les lectures sont rejouées : rejouer un POST/PATCH/DELETE risquerait de l'appliquer deux fois
    const peutReessayer = method === "GET";

    for (let essai = 0; ; essai++) {
        const encoreDesEssais = peutReessayer && essai < DELAIS_NOUVEL_ESSAI.length;

        let res;
        try {
            res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: body === undefined ? undefined : JSON.stringify(body),
            });
        } catch {
            if (encoreDesEssais) {
                await attendre(DELAIS_NOUVEL_ESSAI[essai]);
                continue;
            }
            throw new Error(MSG_RESEAU);
        }

        const data = await lireJson(res);
        const erreurApi = data?.error;

        // Statut temporaire SANS message de notre API = réponse de la plateforme (démarrage, surcharge) : on réessaie
        if (!erreurApi && STATUTS_TEMPORAIRES.includes(res.status) && encoreDesEssais) {
            const retryAfter = Number(res.headers.get("Retry-After"));
            await attendre(retryAfter > 0 ? Math.min(retryAfter * 1000, 15000) : DELAIS_NOUVEL_ESSAI[essai]);
            continue;
        }

        if (!res.ok || erreurApi) {
            throw new Error(erreurApi || MESSAGES_STATUT[res.status] || `Erreur ${res.status}${res.statusText ? ` - ${res.statusText}` : ""}`);
        }
        if (data === null) {
            throw new Error("Réponse invalide du serveur (JSON attendu)");
        }
        return data;
    }
};

export const api = {
    get: (url) => requete(url),
    post: (url, body) => requete(url, { method: "POST", body }),
    put: (url, body) => requete(url, { method: "PUT", body }),
    patch: (url, body) => requete(url, { method: "PATCH", body }),
    delete: (url, body) => requete(url, { method: "DELETE", body }),
};

// Construit "?a=1&b=2" en ignorant les valeurs vides
export const construireQuery = (params = {}) => {
    const q = new URLSearchParams();
    Object.entries(params).forEach(([cle, valeur]) => {
        if (valeur !== undefined && valeur !== null && valeur !== "") q.set(cle, valeur);
    });
    const texte = q.toString();
    return texte ? `?${texte}` : "";
};
