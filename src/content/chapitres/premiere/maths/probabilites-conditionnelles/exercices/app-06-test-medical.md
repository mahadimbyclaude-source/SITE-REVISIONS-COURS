---
titre: Un test de dépistage
type: application
notion: Arbre, totales et inverse
difficulte: Moyen
ordre: 6

enonce: |
  Dans une population, $2\ \%$ des personnes sont atteintes d’une maladie $M$. Un test est positif ($T$) pour $95\ \%$ des personnes malades et pour $10\ \%$ des personnes non malades.

  1. Construire l’arbre pondéré.
  2. Calculer la probabilité qu’une personne choisie au hasard ait un test positif.
  3. Une personne a un test positif. Quelle est la probabilité qu’elle soit malade ? Commenter.

indices:
  - |
    Piste générale : $P(M) = 0{,}02$, $P_M(T) = 0{,}95$ et $P_{\overline{M}}(T) = 0{,}10$.
  - |
    Plus précis : $P(T) = P(M) \, P_M(T) + P(\overline{M}) \, P_{\overline{M}}(T)$ puis $P_T(M) = \dfrac{P(M \cap T)}{P(T)}$.

correction: |
  > **1. Démarche.** On traduit chaque phrase. « $2\ \%$ des personnes sont malades » donne $P(M)$. « $95\ \%$ **des malades** » et « $10\ \%$ **des non malades** » sont des probabilités conditionnelles : elles vont au second niveau.

  $P(M) = 0{,}02$, $P_M(T) = 0{,}95$ et $P_{\overline{M}}(T) = 0{,}10$. On complète : $P(\overline{M}) = 1 - 0{,}02 = 0{,}98$, $P_M(\overline{T}) = 0{,}05$ et $P_{\overline{M}}(\overline{T}) = 0{,}90$.

  $$
  \begin{array}{ccccc}
   & & & \overset{0{,}95}{\nearrow} & T \\
   & \overset{0{,}02}{\nearrow} & M & & \\
   & & & \underset{0{,}05}{\searrow} & \overline{T} \\
  \bullet & & & & \\
   & & & \overset{0{,}10}{\nearrow} & T \\
   & \underset{0{,}98}{\searrow} & \overline{M} & & \\
   & & & \underset{0{,}90}{\searrow} & \overline{T}
  \end{array}
  $$

  > **2. Démarche.** Deux chemins mènent à un test positif : on les additionne (formule des probabilités totales).

  $M$ et $\overline{M}$ forment une partition de l’univers, donc

  $$
  \begin{aligned}
  P(T) &= P(M) \times P_M(T) + P(\overline{M}) \times P_{\overline{M}}(T) \\
  &= 0{,}02 \times 0{,}95 + 0{,}98 \times 0{,}10 \\
  &= 0{,}019 + 0{,}098 \\
  &= 0{,}117.
  \end{aligned}
  $$

  **Conclusion.** La probabilité qu’un test soit positif est de $0{,}117$, soit $11{,}7\ \%$.

  > **3. Démarche.** On sait que le test est positif et on cherche si la personne est malade : c’est $P_T(M)$, et non $P_M(T)$.

  $$
  \begin{aligned}
  P_T(M) &= \frac{P(M \cap T)}{P(T)} \\
  &= \frac{0{,}019}{0{,}117} \\
  &= \frac{19}{117} \approx 0{,}16.
  \end{aligned}
  $$

  **Conclusion.** Une personne dont le test est positif n’a qu’environ $16\ \%$ de chances d’être malade.

  *Commentaire :* ce résultat surprend, car le test détecte $95\ \%$ des malades. Mais la maladie est rare. Sur $1\,000$ personnes, on compte environ $19$ malades positifs, contre $98$ personnes saines positives : la plupart des tests positifs sont de fausses alertes.

  **À retenir.** Ne jamais confondre $P_M(T)$ (la qualité du test) et $P_T(M)$ (ce que veut savoir le patient). Quand un événement est rare, ces deux probabilités peuvent être très différentes.
---
