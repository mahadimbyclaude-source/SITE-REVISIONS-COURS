---
titre: Comités, poignées de main et diagonales
type: application
notion: Combinaisons
difficulte: Facile
ordre: 7

enonce: |
  1. On choisit un comité de $4$ personnes parmi $15$. Combien de comités sont possibles ?
  2. À une réunion de $20$ personnes, chacun serre la main de chacun des autres une fois. Combien de poignées de main sont échangées ?
  3. Au loto, on coche $6$ numéros parmi $49$. Combien de grilles différentes existe-t-il ?
  4. Huit points sont placés dans le plan, trois d’entre eux n’étant jamais alignés. Combien de triangles ont leurs trois sommets parmi ces points ?
  5. Une diagonale d’un polygone relie deux sommets non consécutifs. Montrer qu’un polygone à $n$ côtés possède $\dfrac{n(n - 3)}{2}$ diagonales, et appliquer à un décagone ($10$ côtés).

indices:
  - |
    Dans chaque situation, on choisit un groupe d’éléments sans ordre ni répétition : c’est une combinaison. $\dbinom{n}{k} = \dfrac{n(n - 1)\cdots(n - k + 1)}{k!}$.
  - |
    Une poignée de main correspond à une paire de personnes, un triangle à un ensemble de $3$ points. Pour les diagonales, compte les segments qui joignent deux sommets, puis retire les côtés.

correction: |
  > **Démarche générale.** Un comité, une paire, une grille de loto, un triangle sont des **ensembles** d’éléments : l’ordre ne compte pas et il n’y a pas de répétition. On compte des combinaisons.

  **1.** On choisit un groupe de $4$ personnes parmi $15$, sans ordre :

  $$
  \begin{aligned}
  \binom{15}{4} &= \frac{15 \times 14 \times 13 \times 12}{4 \times 3 \times 2 \times 1} \\
  &= \frac{32\,760}{24} \\
  &= 1\,365.
  \end{aligned}
  $$

  **Conclusion.** $1\,365$ comités sont possibles.

  **2.** Une poignée de main correspond à une paire de personnes (« Léa serre la main de Tom » et « Tom serre la main de Léa », c’est la même) :

  $$
  \binom{20}{2} = \frac{20 \times 19}{2} = 190.
  $$

  **Conclusion.** $190$ poignées de main sont échangées.

  **3.** Une grille est un ensemble de $6$ numéros, sans ordre. On divise par $6! = 720$ :

  $$
  \begin{aligned}
  \binom{49}{6} &= \frac{49 \times 48 \times 47 \times 46 \times 45 \times 44}{720} \\
  &= 13\,983\,816.
  \end{aligned}
  $$

  **Conclusion.** Il existe $13\,983\,816$ grilles, soit presque $14$ millions.

  **4.** Un triangle est déterminé par l’ensemble de ses trois sommets. Trois points choisis ne sont jamais alignés, donc chaque choix donne un triangle, et deux choix différents donnent deux triangles différents :

  $$
  \begin{aligned}
  \binom{8}{3} &= \frac{8 \times 7 \times 6}{3 \times 2 \times 1} \\
  &= \frac{336}{6} \\
  &= 56.
  \end{aligned}
  $$

  **Conclusion.** Il y a $56$ triangles.

  > **5. Démarche.** Un segment qui joint deux sommets correspond à une paire de sommets. Parmi eux, les $n$ côtés ne sont pas des diagonales.

  **Étape 1 : tous les segments.** Le nombre de segments joignant deux sommets est $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$.

  **Étape 2 : on retire les côtés.** Le polygone a $n$ côtés :

  $$
  \begin{aligned}
  \frac{n(n - 1)}{2} - n &= \frac{n(n - 1) - 2n}{2} \\
  &= \frac{n(n - 1 - 2)}{2} \\
  &= \frac{n(n - 3)}{2}.
  \end{aligned}
  $$

  **Étape 3 : décagone.** Avec $n = 10$ : $\dfrac{10 \times 7}{2} = 35$.

  **Conclusion.** Un polygone à $n$ côtés possède $\dfrac{n(n - 3)}{2}$ diagonales, et un décagone en a $35$.

  *Vérification :* pour un carré, $\dfrac{4 \times 1}{2} = 2$ diagonales.

  **À retenir.** Dès qu’on choisit un **groupe** (sans ordre, sans répétition), on compte des combinaisons $\dbinom{n}{k}$. En particulier, le nombre de paires dans un ensemble à $n$ éléments est $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$.
---
