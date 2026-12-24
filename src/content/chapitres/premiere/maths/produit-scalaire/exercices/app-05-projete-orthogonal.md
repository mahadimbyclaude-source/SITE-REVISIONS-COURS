---
titre: Utiliser le projeté orthogonal
type: application
notion: Projeté orthogonal
difficulte: Moyen
ordre: 5

enonce: |
  Dans un repère orthonormé, on donne $A(-1\,;\,2)$, $B(3\,;\,2)$ et $C(2\,;\,5)$. On note $H$ le projeté orthogonal de $C$ sur la droite $(AB)$.

  1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
  2. En déduire la longueur $AH$.
  3. Déterminer les coordonnées de $H$.

indices:
  - |
    Piste générale : $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH}$.
  - |
    Plus précis : $\overrightarrow{AB}(4\,;\,0)$ est horizontal, donc $H$ a la même ordonnée que $A$ et $B$. Si $\overrightarrow{AH}$ et $\overrightarrow{AB}$ ont le même sens, $\overrightarrow{AB} \cdot \overrightarrow{AH} = AB \times AH$.

correction: |
  > **1. Démarche.** On calcule les coordonnées des deux vecteurs (« arrivée moins départ »), puis le produit scalaire.

  **Étape 1 : vecteurs.**

  $$
  \begin{aligned}
  \overrightarrow{AB} &: \ (3 - (-1)\,;\,2 - 2) = (4\,;\,0) \\
  \overrightarrow{AC} &: \ (2 - (-1)\,;\,5 - 2) = (3\,;\,3)
  \end{aligned}
  $$

  **Étape 2 : produit scalaire.**

  $$
  \overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times 3 + 0 \times 3 = 12.
  $$

  > **2. Démarche.** $H$ est le projeté orthogonal de $C$ sur $(AB)$ : on peut remplacer $\overrightarrow{AC}$ par $\overrightarrow{AH}$ dans le produit scalaire. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont alors colinéaires, ce qui permet de calculer avec des longueurs.

  **Étape 1 : propriété du projeté.**

  $$
  \overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH} = 12.
  $$

  **Étape 2 : sens des vecteurs.** Ce nombre est positif, donc $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont de **même sens**, et $\overrightarrow{AB} \cdot \overrightarrow{AH} = AB \times AH$.

  **Étape 3 : longueur.** $AB = \sqrt{4^2 + 0^2} = 4$, donc

  $$
  4 \times AH = 12 \iff AH = 3.
  $$

  **Conclusion.** $AH = 3$.

  > **3. Démarche.** On connaît la position de $H$ : il est sur $(AB)$, à la distance $3$ de $A$, du côté de $B$.

  $A$ et $B$ ont la même ordonnée, $2$ : la droite $(AB)$ est horizontale et l’ordonnée de $H$ est $2$. Le vecteur $\overrightarrow{AB}$ va vers la droite, donc on ajoute $3$ à l’abscisse de $A$ : $-1 + 3 = 2$.

  **Conclusion.** $H$ a pour coordonnées $(2\,;\,2)$.

  *Vérification :* $H$ et $C(2\,;\,5)$ ont la même abscisse, donc $(CH)$ est verticale : elle est bien perpendiculaire à $(AB)$.

  **À retenir.** Avec le projeté orthogonal, le produit scalaire se ramène à un produit de longueurs : $+AB \times AH$ si les vecteurs sont de même sens, $-AB \times AH$ s’ils sont de sens contraires.
---
