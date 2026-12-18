// Données du navigateur enregistrées aussi dans le compte de l'élève (voir synchro.ts) :
// les exercices cochés « Fait » et la dernière page vue. Chaque module qui modifie l'une de
// ces clés appelle signalerModification(cle) juste après l'avoir écrite.

export const CLES_SYNCHRONISEES = ['exercices-faits', 'derniere-visite'];
/** { pseudo } : ce navigateur est connecté à un compte. */
export const CLE_COMPTE = 'compte';
/** Dernier total de points connu du compte (affichage du bandeau ; calculé par le serveur). */
export const CLE_POINTS = 'points-total';
/** Clés modifiées dans ce navigateur, pas encore enregistrées dans le compte. */
export const CLE_A_ENVOYER = 'compte-a-envoyer';

export function lireAEnvoyer(): string[] {
  try {
    const liste = JSON.parse(localStorage.getItem(CLE_A_ENVOYER) ?? '[]');
    return Array.isArray(liste) ? liste.filter((c) => CLES_SYNCHRONISEES.includes(c)) : [];
  } catch {
    return [];
  }
}

export function ecrireAEnvoyer(cles: string[]) {
  try {
    if (cles.length === 0) localStorage.removeItem(CLE_A_ENVOYER);
    else localStorage.setItem(CLE_A_ENVOYER, JSON.stringify([...new Set(cles)]));
  } catch {
    // Stockage indisponible : rien à retenir.
  }
}

export function signalerModification(cle: string) {
  try {
    if (!localStorage.getItem(CLE_COMPTE)) return;
  } catch {
    return;
  }
  ecrireAEnvoyer([...lireAEnvoyer(), cle]);
  window.dispatchEvent(new CustomEvent('compte:modification'));
}
