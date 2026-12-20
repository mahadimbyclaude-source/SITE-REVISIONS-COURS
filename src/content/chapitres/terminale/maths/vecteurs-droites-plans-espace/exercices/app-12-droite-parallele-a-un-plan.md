---
titre: Une droite parallèle à un plan
type: application
notion: Positions relatives
difficulte: Moyen
ordre: 12

enonce: |
  $ABCDEFGH$ est un cube (face du bas $ABCD$, $E$ au-dessus de $A$, etc.). On se place dans le repère $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$. On note $K$ le milieu de $[BC]$ et $L$ le milieu de $[GH]$.

  1. Donner les coordonnées de $K$, de $L$ et du vecteur $\overrightarrow{KL}$.
  2. Montrer que la droite $(KL)$ est parallèle au plan $(ACH)$.
  3. La droite $(KL)$ est-elle contenue dans le plan $(ACH)$ ?
  4. La droite $(KL)$ est-elle parallèle au plan $(ABF)$ ?

indices:
  - |
    Une droite de vecteur directeur $\vec{w}$ est parallèle au plan $(ACH)$ si $\vec{w}$ est une combinaison linéaire de $\overrightarrow{AC}$ et $\overrightarrow{AH}$ : cherche $a$ et $b$ tels que $\overrightarrow{KL} = a\overrightarrow{AC} + b\overrightarrow{AH}$.
  - |
    Pour la question 3, regarde si le point $K$ appartient au plan $(ACH)$. Pour la question 4, le plan $(ABF)$ est dirigé par $\overrightarrow{AB}(1\,;\,0\,;\,0)$ et $\overrightarrow{AE}(0\,;\,0\,;\,1)$ : que vaut l’ordonnée d’une combinaison de ces deux vecteurs ?

correction: |
  > **1. Démarche.** Coordonnées des sommets, puis moyenne pour les milieux, puis « extrémité moins origine ».

  $B(1\,;\,0\,;\,0)$ et $C(1\,;\,1\,;\,0)$ donnent $K\left(1\,;\,\dfrac{1}{2}\,;\,0\right)$ ; $G(1\,;\,1\,;\,1)$ et $H(0\,;\,1\,;\,1)$ donnent $L\left(\dfrac{1}{2}\,;\,1\,;\,1\right)$. Donc $\overrightarrow{KL}\left(-\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,1\right)$.

  > **2. Démarche.** On cherche à écrire le vecteur directeur de la droite comme combinaison linéaire de deux vecteurs directeurs du plan : trois équations, deux inconnues.

  $\overrightarrow{AC}(1\,;\,1\,;\,0)$ et $\overrightarrow{AH}(0\,;\,1\,;\,1)$, non colinéaires. L’égalité $\overrightarrow{KL} = a\overrightarrow{AC} + b\overrightarrow{AH}$ s’écrit

  $$
  \begin{cases} -\dfrac{1}{2} = a \\[4pt] \dfrac{1}{2} = a + b \\[4pt] 1 = b \end{cases}
  $$

  La première et la troisième équation donnent $a = -\dfrac{1}{2}$ et $b = 1$ ; la deuxième est vérifiée : $-\dfrac{1}{2} + 1 = \dfrac{1}{2}$. Donc $\overrightarrow{KL} = -\dfrac{1}{2}\overrightarrow{AC} + \overrightarrow{AH}$ : la droite $(KL)$ est parallèle au plan $(ACH)$.

  > **3. Démarche.** Une droite parallèle à un plan y est contenue si et seulement si l’un de ses points est dans le plan. On teste $K$.

  $K \in (ACH)$ si et seulement si $\overrightarrow{AK} = a\overrightarrow{AC} + b\overrightarrow{AH}$, avec $\overrightarrow{AK}\left(1\,;\,\dfrac{1}{2}\,;\,0\right)$, c’est-à-dire s’il existe $a$ et $b$ tels que

  $$
  \begin{cases} 1 = a \\[4pt] \dfrac{1}{2} = a + b \\[4pt] 0 = b \end{cases}
  \iff
  \begin{cases} a = 1 \\[4pt] \dfrac{1}{2} = 1 \\[4pt] b = 0 \end{cases}
  $$

  La première équation donne $a = 1$, la troisième $b = 0$, et la deuxième devient $\dfrac{1}{2} = 1$ : faux. Le système n’a pas de solution, donc $K \notin (ACH)$ : la droite $(KL)$ est **strictement** parallèle au plan $(ACH)$.

  > **4. Démarche.** On utilise la même caractérisation avec les vecteurs directeurs du plan $(ABF)$.

  Toute combinaison $a\overrightarrow{AB} + b\overrightarrow{AE}$ a pour coordonnées $(a\,;\,0\,;\,b)$ : son ordonnée est nulle. Or l’ordonnée de $\overrightarrow{KL}$ vaut $\dfrac{1}{2} \neq 0$. Donc $(KL)$ n’est pas parallèle au plan $(ABF)$ : elle le coupe en un point.

  **À retenir.** Une droite est parallèle à un plan si et seulement si son vecteur directeur est une combinaison linéaire de deux vecteurs directeurs du plan. Elle est contenue dans le plan si, de plus, l’un de ses points appartient au plan.
---
