---
titre: Les points à égale distance de deux points
type: application
notion: Équation cartésienne d’un plan
difficulte: Moyen
ordre: 12

enonce: |
  L’espace est muni d’un repère orthonormé. On considère les points $A(1\,;\,2\,;\,0)$ et $B(3\,;\,0\,;\,4)$, et l’ensemble $\mathcal{E}$ des points $M(x\,;\,y\,;\,z)$ tels que $MA = MB$.

  1. Montrer que $M \in \mathcal{E}$ si et seulement si $x - y + 2z - 5 = 0$. Quelle est la nature de $\mathcal{E}$ ?
  2. Calculer les coordonnées du milieu $I$ de $[AB]$ et du vecteur $\overrightarrow{AB}$. Que remarque-t-on ? Décrire géométriquement l’ensemble $\mathcal{E}$.
  3. Le point $C(4\,;\,1\,;\,1)$ est-il à égale distance de $A$ et de $B$ ? Vérifier en calculant $CA$ et $CB$.

indices:
  - |
    $MA = MB \iff MA^2 = MB^2$ (les distances sont positives). Développe $(x - 1)^2 + (y - 2)^2 + z^2 = (x - 3)^2 + y^2 + (z - 4)^2$ : les carrés $x^2$, $y^2$, $z^2$ disparaissent.
  - |
    Compare le vecteur normal de $\mathcal{E}$ avec $\overrightarrow{AB}$, et regarde si $I$ vérifie l’équation. Dans le plan, l’ensemble des points équidistants de $A$ et $B$ est la médiatrice de $[AB]$.

correction: |
  > **1. Démarche.** On élève au carré pour faire disparaître les racines, puis on développe : les termes du second degré se simplifient et il reste une équation du premier degré, celle d’un plan.

  **Étape 1 : passage aux carrés.** Deux nombres positifs sont égaux si et seulement si leurs carrés le sont : $MA = MB \iff MA^2 = MB^2$. C’est-à-dire :

  $$
  \begin{aligned}
  &(x - 1)^2 + (y - 2)^2 + z^2 \\
  &\quad = (x - 3)^2 + y^2 + (z - 4)^2.
  \end{aligned}
  $$

  **Étape 2 : développement.** Le membre de gauche vaut $x^2 - 2x + 1 + y^2 - 4y + 4 + z^2$. Celui de droite vaut $x^2 - 6x + 9 + y^2 + z^2 - 8z + 16$.

  **Étape 3 : simplification.** $x^2$, $y^2$ et $z^2$ apparaissent des deux côtés et se simplifient :

  $$
  \begin{aligned}
  -2x - 4y + 5 &= -6x - 8z + 25 \\
  4x - 4y + 8z - 20 &= 0 \\
  x - y + 2z - 5 &= 0.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $4$. Chaque étape est une équivalence.

  **Conclusion.** $M \in \mathcal{E} \iff x - y + 2z - 5 = 0$. Les coefficients de $x$, $y$ et $z$ ne sont pas tous nuls : $\mathcal{E}$ est un **plan**, de vecteur normal $\vec{n}(1\,;\,-1\,;\,2)$.

  > **2. Démarche.** On compare le vecteur normal avec $\overrightarrow{AB}$, et on teste le milieu.

  **Étape 1 : milieu.** $I\left(\dfrac{1 + 3}{2}\,;\,\dfrac{2 + 0}{2}\,;\,\dfrac{0 + 4}{2}\right)$, soit $I(2\,;\,1\,;\,2)$. Il vérifie l’équation : $2 - 1 + 4 - 5 = 0$, donc $I \in \mathcal{E}$.

  **Étape 2 : vecteur.** $\overrightarrow{AB}(2\,;\,-2\,;\,4) = 2\vec{n}$ : $\overrightarrow{AB}$ est aussi normal à $\mathcal{E}$.

  **Conclusion.** $\mathcal{E}$ est le plan qui passe par le milieu de $[AB]$ et qui est orthogonal à la droite $(AB)$. C’est le **plan médiateur** du segment $[AB]$, l’équivalent dans l’espace de la médiatrice.

  > **3. Démarche.** On teste l’équation, puis on confirme par le calcul des distances.

  **Étape 1 : équation.** $4 - 1 + 2 \times 1 - 5 = 0$, donc $C \in \mathcal{E}$ : $C$ est à égale distance de $A$ et de $B$.

  **Étape 2 : vérification par les longueurs.** $\overrightarrow{CA}(-3\,;\,1\,;\,-1)$ et $\overrightarrow{CB}(-1\,;\,-1\,;\,3)$ :

  $$
  \begin{aligned}
  CA &= \sqrt{9 + 1 + 1} = \sqrt{11} \\
  CB &= \sqrt{1 + 1 + 9} = \sqrt{11}
  \end{aligned}
  $$

  **Conclusion.** $CA = CB = \sqrt{11}$.

  **À retenir.** Une condition de distance $MA = MB$ se traduit par $MA^2 = MB^2$ ; en développant, on obtient l’équation du plan médiateur de $[AB]$, qui passe par le milieu de $[AB]$ et a pour vecteur normal $\overrightarrow{AB}$.
---
