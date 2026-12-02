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

  $MA = MB \iff MA^2 = MB^2$ (deux nombres positifs sont égaux si et seulement si leurs carrés le sont), c’est-à-dire

  $$
  (x - 1)^2 + (y - 2)^2 + z^2 = (x - 3)^2 + y^2 + (z - 4)^2.
  $$

  En développant : $x^2 - 2x + 1 + y^2 - 4y + 4 + z^2 = x^2 - 6x + 9 + y^2 + z^2 - 8z + 16$, soit après simplification $4x - 4y + 8z - 20 = 0$, ou encore $x - y + 2z - 5 = 0$.

  Les coefficients $(1\,;\,-1\,;\,2)$ ne sont pas tous nuls : $\mathcal{E}$ est un **plan**, de vecteur normal $\vec{n}(1\,;\,-1\,;\,2)$.

  > **2. Démarche.** On compare le vecteur normal avec $\overrightarrow{AB}$, et on teste le milieu.

  $I(2\,;\,1\,;\,2)$ et $\overrightarrow{AB}(2\,;\,-2\,;\,4) = 2\vec{n}$. De plus, $I$ vérifie l’équation : $2 - 1 + 4 - 5 = 0$.

  $\mathcal{E}$ est donc le plan passant par le milieu de $[AB]$ et orthogonal à la droite $(AB)$ : c’est le **plan médiateur** du segment $[AB]$, l’équivalent dans l’espace de la médiatrice.

  > **3. Démarche.** On teste l’équation, puis on confirme par le calcul des distances.

  $4 - 1 + 2 - 5 = 0$ : $C \in \mathcal{E}$. En effet, $\overrightarrow{CA}(-3\,;\,1\,;\,-1)$ et $\overrightarrow{CB}(-1\,;\,-1\,;\,3)$ donnent $CA = CB = \sqrt{11}$.

  **À retenir.** Une condition de distance $MA = MB$ se traduit par $MA^2 = MB^2$ ; en développant, on obtient l’équation du plan médiateur de $[AB]$, qui passe par le milieu de $[AB]$ et a pour vecteur normal $\overrightarrow{AB}$.
---
