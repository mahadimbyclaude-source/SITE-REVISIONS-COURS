---
titre: Droites et systèmes
type: application
notion: Nombre de solutions
difficulte: Facile
ordre: 7

enonce: |
  Dans un repère, on considère les droites $d_1 : 3x - 2y = 1$, $d_2 : x + y = 7$ et $d_3 : -6x + 4y = 5$.

  1. Les droites $d_1$ et $d_2$ sont-elles sécantes ? Si oui, calculer les coordonnées de leur point d’intersection.
  2. Les droites $d_1$ et $d_3$ sont-elles sécantes ? Que peut-on dire du système formé par leurs équations ?
  3. Tracer les trois droites et vérifier les résultats sur le dessin.

indices:
  - |
    Deux droites d’équations $ax + by = e$ et $cx + dy = f$ sont sécantes si et seulement si $ad - bc \neq 0$. Leur point d’intersection a pour coordonnées la solution du système.
  - |
    Pour tracer une droite, calcule deux de ses points, par exemple en prenant $x = 1$ puis $x = 3$.

correction: |
  > **1. Démarche.** On calcule le déterminant du système formé par les deux équations, puis on le résout.

  **Étape 1 : déterminant.** $ad - bc = 3 \times 1 - (-2) \times 1 = 5 \neq 0$ : les droites sont sécantes.

  **Étape 2 : point d’intersection.** Ses coordonnées vérifient les deux équations :

  $$
  \begin{aligned}
  &\ \begin{cases} 3x - 2y = 1 \\ x + y = 7 \end{cases} \\
  \iff&\ \begin{cases} 3x - 2(7 - x) = 1 \\ y = 7 - x \end{cases} \\
  \iff&\ \begin{cases} 5x = 15 \\ y = 7 - x \end{cases} \\
  \iff&\ \begin{cases} x = 3 \\ y = 4 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Les droites $d_1$ et $d_2$ se coupent au point de coordonnées $(3\,;\,4)$.

  *Vérification :* $3 \times 3 - 2 \times 4 = 1$ et $3 + 4 = 7$.

  > **2. Démarche.** Même calcul de déterminant ; s’il est nul, on compare les équations.

  **Étape 1 : déterminant.** $ad - bc = 3 \times 4 - (-2) \times (-6) = 12 - 12 = 0$ : les droites sont parallèles.

  **Étape 2 : confondues ou distinctes ?** On multiplie l’équation de $d_1$ par $2$, puis on ajoute celle de $d_3$ :

  $$
  \begin{aligned}
  (6x - 4y) + (-6x + 4y) &= 2 + 5 \\
  0 &= 7
  \end{aligned}
  $$

  C’est impossible : les droites n’ont aucun point commun.

  **Conclusion.** $d_1$ et $d_3$ ne sont pas sécantes : elles sont strictement parallèles. Le système formé par leurs équations n’a aucune solution.

  > **3. Démarche.** On calcule deux points de chaque droite.

  **Étape 1 : deux points par droite.** On choisit $x$ et on calcule $y$ :

  | Droite | Premier point | Second point |
  | --- | --- | --- |
  | $d_1$ | $(1\,;\,1)$ | $(3\,;\,4)$ |
  | $d_2$ | $(3\,;\,4)$ | $(7\,;\,0)$ |
  | $d_3$ | $\left(1\,;\,\dfrac{11}{4}\right)$ | $\left(3\,;\,\dfrac{23}{4}\right)$ |

  **Étape 2 : lecture.** Sur le dessin, $d_1$ et $d_2$ se coupent en $(3\,;\,4)$. La droite $d_3$ est parallèle à $d_1$, au-dessus d’elle.

  **Conclusion.** Le dessin confirme les résultats des questions 1 et 2.

  **À retenir.** Résoudre un système de deux équations linéaires, c’est chercher l’intersection de deux droites : le déterminant dit si elles sont sécantes ou parallèles.
---
