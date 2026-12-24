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

  On note $P$ : « le quadrilatère est un losange », et $Q$ : « ses diagonales sont perpendiculaires ».

  - **Réciproque** ($Q \Rightarrow P$) : « si les diagonales d’un quadrilatère sont perpendiculaires, alors c’est un losange ».
  - **Contraposée** ($\text{non}(Q) \Rightarrow \text{non}(P)$) : « si les diagonales d’un quadrilatère ne sont pas perpendiculaires, alors ce n’est pas un losange ».
  - **Négation** ($P$ et $\text{non}(Q)$) : « il existe un losange dont les diagonales ne sont pas perpendiculaires ».

  > **2. Démarche.** La contraposée a la même valeur de vérité que $(P)$, la négation la valeur contraire.

  **Contraposée.** Elle a la même valeur de vérité que $(P)$ : elle est vraie.

  **Négation.** Elle a la valeur de vérité contraire : elle est fausse.

  *Remarque :* on ne peut rien dire de la réciproque sans l’étudier.

  > **3. Démarche.** On vérifie que les diagonales sont perpendiculaires, puis on compare deux côtés consécutifs.

  **Étape 1 : diagonales.** $A$ et $C$ ont pour abscisse $0$ : $(AC)$ est l’axe des ordonnées. $B$ et $D$ ont pour ordonnée $0$ : $(BD)$ est l’axe des abscisses. Le repère est orthonormé, donc les diagonales sont perpendiculaires.

  **Étape 2 : longueurs de deux côtés.**

  $$
  \begin{aligned}
  AB &= \sqrt{(-1 - 0)^2 + (0 - 2)^2} \\
  &= \sqrt{5} \\
  BC &= \sqrt{(0 + 1)^2 + (-3 - 0)^2} \\
  &= \sqrt{10}
  \end{aligned}
  $$

  $AB \neq BC$ : $ABCD$ n’est pas un losange.

  **Conclusion.** Ce quadrilatère a des diagonales perpendiculaires, mais ce n’est pas un losange. C’est un contre-exemple : la réciproque de $(P)$ est fausse.

  > **4. Démarche.** Même travail avec une proposition qui dépend d’un réel $x$.

  **Valeur de vérité de la proposition.** Si $x > 2$, alors $x > 0$, donc $x^2 > 2x$. Or $2x > 4$, donc $x^2 > 4$ : elle est vraie.

  | Phrase | Écriture | Vraie ou fausse ? |
  | --- | --- | --- |
  | Réciproque | $\forall x \in \R,\ x^2 > 4 \Rightarrow x > 2$ | fausse, avec $x = -3$ |
  | Contraposée | $\forall x \in \R,\ x^2 \leq 4 \Rightarrow x \leq 2$ | vraie, comme la proposition |
  | Négation | $\exists x \in \R,\ x > 2 \text{ et } x^2 \leq 4$ | fausse |

  **À retenir.** Réciproque et contraposée sont deux implications ; la négation n’en est pas une : c’est l’affirmation qu’il existe un contre-exemple.
---
