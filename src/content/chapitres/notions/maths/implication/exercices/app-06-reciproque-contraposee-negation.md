---
titre: Réciproque, contraposée, négation
type: application
notion: Contraposée
difficulte: Moyen
ordre: 6

enonce: |
  On considère la proposition $(P)$ : « si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires ».

  1. Écrire la réciproque, la contraposée et la négation de $(P)$.
  2. On admet que $(P)$ est vraie. Que peut-on dire de sa contraposée ? de sa négation ?
  3. Dans un repère orthonormé, on donne $A(0\,;\,2)$, $B(-1\,;\,0)$, $C(0\,;\,-3)$ et $D(1\,;\,0)$. Montrer que les diagonales de $ABCD$ sont perpendiculaires, mais que $ABCD$ n’est pas un losange. Que peut-on en conclure ?
  4. Reprendre les questions 1 et 2 avec la proposition « pour tout réel $x$, si $x > 2$, alors $x^2 > 4$ ».

indices:
  - |
    Réciproque : on échange les deux parties. Contraposée : on les nie et on les échange. Négation : « il existe un losange dont les diagonales ne sont pas perpendiculaires ».
  - |
    Question 3 : les diagonales $[AC]$ et $[BD]$ sont portées par les axes. Calcule $AB$ et $BC$.

correction: |
  > **1. Démarche.** On applique les trois définitions.

  - Réciproque : « si les diagonales d’un quadrilatère sont perpendiculaires, alors c’est un losange ».
  - Contraposée : « si les diagonales d’un quadrilatère ne sont pas perpendiculaires, alors ce n’est pas un losange ».
  - Négation : « il existe un losange dont les diagonales ne sont pas perpendiculaires ».

  > **2. Démarche.** La contraposée a la même valeur de vérité que $(P)$, la négation la valeur contraire.

  La contraposée est vraie, et la négation est fausse.

  > **3. Démarche.** On vérifie que les diagonales sont perpendiculaires, puis on compare deux côtés consécutifs.

  $A$ et $C$ ont pour abscisse $0$ : $(AC)$ est l’axe des ordonnées. $B$ et $D$ ont pour ordonnée $0$ : $(BD)$ est l’axe des abscisses. Les diagonales sont donc perpendiculaires.

  Mais $AB = \sqrt{1^2 + 2^2} = \sqrt{5}$ et $BC = \sqrt{1^2 + 3^2} = \sqrt{10}$ : deux côtés consécutifs n’ont pas la même longueur, donc $ABCD$ n’est pas un losange (c’est un « cerf-volant »). C’est un contre-exemple : la réciproque de $(P)$ est fausse.

  > **4. Démarche.** Même travail avec une proposition qui dépend d’un réel $x$.

  - Réciproque : $\forall x \in \R,\ x^2 > 4 \Rightarrow x > 2$. Fausse ($x = -3$).
  - Contraposée : $\forall x \in \R,\ x^2 \leq 4 \Rightarrow x \leq 2$. Vraie, comme la proposition de départ.
  - Négation : $\exists x \in \R,\ x > 2 \text{ et } x^2 \leq 4$. Fausse.

  La proposition de départ est vraie : si $x > 2$, alors $x > 0$ et $x^2 = x \times x > 2 \times 2 = 4$.

  **À retenir.** Réciproque et contraposée sont deux implications ; la négation n’en est pas une : c’est l’affirmation qu’il existe un contre-exemple.
---
