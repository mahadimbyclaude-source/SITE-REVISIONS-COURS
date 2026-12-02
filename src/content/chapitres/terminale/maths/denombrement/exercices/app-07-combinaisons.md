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

  **1.** $\dbinom{15}{4} = \dfrac{15 \times 14 \times 13 \times 12}{4 \times 3 \times 2 \times 1} = 1\,365$ comités.

  **2.** Une poignée de main est une paire de personnes : $\dbinom{20}{2} = \dfrac{20 \times 19}{2} = 190$ poignées de main.

  **3.** $\dbinom{49}{6} = \dfrac{49 \times 48 \times 47 \times 46 \times 45 \times 44}{720} = 13\,983\,816$ grilles.

  **4.** Trois points non alignés définissent un triangle, et deux ensembles de trois points différents donnent deux triangles différents : $\dbinom{8}{3} = \dfrac{8 \times 7 \times 6}{6} = 56$ triangles.

  > **5. Démarche.** Un segment qui joint deux sommets correspond à une paire de sommets. Parmi eux, les $n$ côtés ne sont pas des diagonales.

  Il y a $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$ segments joignant deux sommets, dont $n$ côtés. Le nombre de diagonales est donc

  $$
  \frac{n(n - 1)}{2} - n = \frac{n(n - 1) - 2n}{2} = \frac{n(n - 3)}{2}.
  $$

  Pour un décagone : $\dfrac{10 \times 7}{2} = 35$ diagonales. (Vérification avec un carré : $\dfrac{4 \times 1}{2} = 2$ diagonales.)

  **À retenir.** Dès qu’on choisit un **groupe** (sans ordre, sans répétition), on compte des combinaisons $\dbinom{n}{k}$. En particulier, le nombre de paires dans un ensemble à $n$ éléments est $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$.
---
