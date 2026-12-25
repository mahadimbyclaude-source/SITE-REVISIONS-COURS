---
titre: Le berger et la rivière
type: olympiade
theme: Géométrie
difficulte: Difficile
duree_estimee: 30
ordre: 9
enonce: |
  Dans un repère orthonormé (unité : le kilomètre), une rivière coule le long de l’axe des abscisses. Un berger se trouve au point $A(0\,;\,2)$ et sa maison au point $B(8\,;\,4)$. Avant de rentrer, il doit faire boire ses moutons à la rivière, en un point $M(x\,;\,0)$ avec $0 \leq x \leq 8$. Il cherche le trajet $AM + MB$ le plus court.

  1. Calculer la longueur du trajet quand $M$ est le point $(4\,;\,0)$. Donner une valeur approchée au centième.
  2. Soit $A'$ le point $(0\,;\,-2)$. Montrer que $MA = MA'$ pour tout point $M$ de la rivière.
  3. En déduire que le trajet mesure toujours au moins $10$ km.
  4. Trouver la position exacte du point $M$ pour laquelle le trajet mesure $10$ km.
indices:
  - |
    Piste générale : le trajet $AM + MB$ a la même longueur que le trajet $A'M + MB$. Où faut-il placer $M$ pour que ce second trajet soit une ligne droite ?
  - |
    Plus précis : le plus court chemin de $A'$ à $B$ est le segment $[A'B]$. Calcule sa longueur, puis cherche l’équation de la droite $(A'B)$ et son point d’ordonnée $0$.
correction: |
  > **1. Démarche.** On utilise la formule de la distance entre deux points.

  - $AM = \sqrt{4^2 + 2^2} = \sqrt{20}$
  - $MB = \sqrt{(8 - 4)^2 + 4^2} = \sqrt{32}$

  **Conclusion.** Le trajet mesure $\sqrt{20} + \sqrt{32} \approx 10{,}13$ km.

  > **2. Démarche.** On calcule les deux distances avec les coordonnées de $M(x\,;\,0)$.

  - $MA = \sqrt{x^2 + 2^2} = \sqrt{x^2 + 4}$
  - $MA' = \sqrt{x^2 + (-2)^2} = \sqrt{x^2 + 4}$

  **Conclusion.** $MA = MA'$ pour tout point $M$ de la rivière. C’est normal : $A'$ est le symétrique de $A$ par rapport à la rivière.

  > **3. Démarche.** On remplace $AM$ par $A'M$. Le trajet va alors de $A'$ à $B$ en passant par $M$ : il ne peut pas être plus court que la ligne droite.

  **Étape 1 : transformer le trajet.** $AM + MB = A'M + MB$.

  **Étape 2 : comparer à la ligne droite.** D’après l’inégalité triangulaire, $A'M + MB \geq A'B$.

  **Étape 3 : calculer $A'B$.**

  $$
  \begin{aligned}
  A'B &= \sqrt{(8 - 0)^2 + (4 - (-2))^2} \\
  &= \sqrt{64 + 36} \\
  &= 10
  \end{aligned}
  $$

  **Conclusion.** Quel que soit le point $M$, le trajet mesure au moins $10$ km.

  > **4. Démarche.** Il y a égalité quand $M$ est sur le segment $[A'B]$. On cherche donc le point où la droite $(A'B)$ coupe l’axe des abscisses.

  **Étape 1 : l’équation de $(A'B)$.** Le coefficient directeur est $\dfrac{4 - (-2)}{8 - 0} = \dfrac{6}{8} = \dfrac{3}{4}$. L’ordonnée à l’origine est $-2$. La droite a pour équation $y = \dfrac{3}{4}x - 2$.

  **Étape 2 : le point d’ordonnée $0$.**

  $$
  \begin{aligned}
  & \frac{3}{4}x - 2 = 0 \\
  \iff\ & x = 2 \times \frac{4}{3} \\
  \iff\ & x = \frac{8}{3}
  \end{aligned}
  $$

  Comme $0 \leq \dfrac{8}{3} \leq 8$, ce point est bien sur le segment $[A'B]$.

  **Conclusion.** Le berger doit aller au point $M\left(\dfrac{8}{3}\,;\,0\right)$ : le trajet mesure alors exactement $10$ km.

  *Vérification :* $AM = \sqrt{\dfrac{64}{9} + 4} = \dfrac{10}{3}$ et $MB = \sqrt{\dfrac{256}{9} + 16} = \dfrac{20}{3}$. La somme vaut bien $10$.

  **À retenir.** Pour raccourcir un chemin qui touche une droite, on prend le **symétrique** d’une extrémité : le chemin cassé devient une ligne droite. La lumière fait la même chose sur un miroir.
---
