// Petites icônes SVG en ligne (trait 2 px, couleur = currentColor), partagées entre
// le composant Icone.astro et le rendu des cartes d'exercice dans le navigateur.

export const CHEMINS_ICONES = {
  recherche: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  ampoule:
    '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2V16h5v-.2c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3Z"/>',
  horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cours: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13v4H6a2 2 0 0 1-2-2Z"/>',
  fiche: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  application: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  controle:
    '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/>',
  // Une flamme : onglet « Masochiste » (exos très difficiles).
  flamme:
    '<path d="M12 3c.6 3.4 5 5.4 5 10.5a5 5 0 0 1-10 0c0-2.6 1.3-4.4 2.6-5.7.2 2 1.1 3.2 2.4 3.2 0-3.2-1.2-5.2 0-8Z"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  externe: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  sablier: '<path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/>',
  liens: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
  message: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/>',
  drapeau: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  telecharger: '<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>',
  perso: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  lune: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
  soleil:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  calculatrice:
    '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8v3H8z"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>',
  croix: '<path d="M6 6l12 12M18 6 6 18"/>',
  // Une toque de diplômé : rubrique LLG (niveau des grands lycées).
  toque: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
  // Une médaille : rubrique « Road to Olympiades ».
  medaille: '<circle cx="12" cy="15" r="6"/><path d="M8.5 10 5 3h5l2 4 2-4h5l-3.5 7"/><path d="M12 12.5v5"/>',
  // Une coupe : classement des points.
  trophee:
    '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3"/><path d="M12 13v4M8 21h8M9.5 17h5"/>',
  corbeille: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  effacer: '<path d="M21 5H9l-6 7 6 7h12V5Z"/><path d="m12 9 6 6M18 9l-6 6"/>',
  // Lecteur d'animation.
  lecture: '<path d="M7 4.5v15l12-7.5-12-7.5Z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  precedente: '<path d="M18 5v14l-10-7 10-7Z"/><path d="M5 5v14"/>',
  suivante: '<path d="M6 5v14l10-7L6 5Z"/><path d="M19 5v14"/>',
  son: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
  'plein-ecran': '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
} as const;

export type NomIcone = keyof typeof CHEMINS_ICONES;

export function htmlIcone(nom: NomIcone, classe?: string) {
  return (
    `<svg${classe ? ` class="${classe}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
    `stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">` +
    `${CHEMINS_ICONES[nom]}</svg>`
  );
}
