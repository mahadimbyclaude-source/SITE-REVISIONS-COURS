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

  $ad - bc = 3 \times 1 - (-2) \times 1 = 5 \neq 0$ : les droites sont sécantes. Par substitution, $y = 7 - x$, puis $3x - 2(7 - x) = 1$, soit $5x = 15$ : $x = 3$ et $y = 4$. Le point d’intersection est $(3\,;\,4)$ ; vérification : $9 - 8 = 1$ et $3 + 4 = 7$.

  > **2. Démarche.** Même calcul de déterminant ; s’il est nul, on compare les équations.

  $ad - bc = 3 \times 4 - (-2) \times (-6) = 12 - 12 = 0$ : les droites sont parallèles. Avec $2L_1 + L_3$ : $0 = 2 + 5 = 7$, impossible. Elles sont donc strictement parallèles, et le système n’a aucune solution.

  > **3. Démarche.** On calcule deux points de chaque droite.

  $d_1$ passe par $(1\,;\,1)$ et $(3\,;\,4)$ ; $d_2$ par $(3\,;\,4)$ et $(7\,;\,0)$ ; $d_3$ par $\left(1\,;\,\dfrac{11}{4}\right)$ et $\left(3\,;\,\dfrac{23}{4}\right)$. Sur le dessin, $d_1$ et $d_2$ se coupent en $(3\,;\,4)$, et $d_3$ est parallèle à $d_1$, au-dessus d’elle.

  **À retenir.** Résoudre un système de deux équations linéaires, c’est chercher l’intersection de deux droites : le déterminant dit si elles sont sécantes ou parallèles.
---
