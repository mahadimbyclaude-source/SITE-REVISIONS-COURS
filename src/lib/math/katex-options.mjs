// Options KaTeX partagées entre le rendu au build (rehype-katex)
// et le rendu des extraits de recherche dans le navigateur.

export const katexMacros = {
  // Ensembles de nombres
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\C': '\\mathbb{C}',
  // Intervalles à la française : o = ouvert, f = fermé.
  // \interoo{-\infty}{-1}  →  ]-∞ ; -1[
  '\\interff': '\\mathopen{[}#1\\,;\\,#2\\mathclose{]}',
  '\\interoo': '\\mathopen{]}#1\\,;\\,#2\\mathclose{[}',
  '\\interof': '\\mathopen{]}#1\\,;\\,#2\\mathclose{]}',
  '\\interfo': '\\mathopen{[}#1\\,;\\,#2\\mathclose{[}',
  // Couple oxydant/réducteur (chimie) : \couple{Cu^{2+}}{Cu}  →  Cu²⁺/Cu.
  // La barre oblique n'est pas une fraction : la macro évite qu'elle soit signalée.
  '\\couple': '\\mathrm{#1}/\\mathrm{#2}',
};

export const katexOptions = {
  macros: katexMacros,
  // Les accents dans \text{...} sont normaux en français : on ne les signale pas.
  strict: (code) => (code === 'unicodeTextInMathMode' ? 'ignore' : 'warn'),
};
