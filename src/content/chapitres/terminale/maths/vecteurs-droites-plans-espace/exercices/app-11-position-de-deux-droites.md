---
titre: Sécantes, parallèles ou non coplanaires ?
type: application
notion: Positions relatives
difficulte: Moyen
ordre: 11

enonce: |
  L’espace est muni d’un repère. On considère la droite

  $$
  d : \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3t \end{cases} \qquad (t \in \R).
  $$

  Étudier la position relative de $d$ et de chacune des droites suivantes. En cas d’intersection, donner les coordonnées du point commun.

  1. $d_1 : \begin{cases} x = 3 + 2s \\ y = -2s \\ z = 4 + 6s \end{cases}$ ($s \in \R$)
  2. $d_2 : \begin{cases} x = 1 + s \\ y = -1 + 2s \\ z = 4 - s \end{cases}$ ($s \in \R$)
  3. $d_3 : \begin{cases} x = 2 + s \\ y = 3 + 2s \\ z = -1 - s \end{cases}$ ($s \in \R$)

indices:
  - |
    Commence toujours par comparer les vecteurs directeurs : colinéaires, les droites sont parallèles (reste à savoir si elles sont confondues) ; non colinéaires, elles sont sécantes ou non coplanaires.
  - |
    Pour chercher un point commun, écris $1 + t = 1 + s$, $2 - t = -1 + 2s$, $3t = 4 - s$ (paramètres différents !). Résous avec les deux premières équations et vérifie la troisième.

correction: |
  > **Démarche générale.** On compare d’abord les vecteurs directeurs. Si les droites ne sont pas parallèles, on cherche un point commun en égalant les coordonnées, avec deux paramètres **différents** $t$ et $s$ : trois équations, deux inconnues. Deux équations donnent $t$ et $s$, la troisième tranche entre « sécantes » et « non coplanaires ». Un vecteur directeur de $d$ est $\vec{u}(1\,;\,-1\,;\,3)$.

  **1.** Un vecteur directeur de $d_1$ est $(2\,;\,-2\,;\,6) = 2\vec{u}$ : les droites sont parallèles. Le point $(3\,;\,0\,;\,4)$ de $d_1$ (pour $s = 0$) est sur $d$ si et seulement s’il existe un réel $t$ tel que

  $$
  \begin{cases} 3 = 1 + t \\ 0 = 2 - t \\ 4 = 3t \end{cases}
  \iff
  \begin{cases} t = 2 \\ t = 2 \\ t = \dfrac{4}{3} \end{cases}
  $$

  Ces conditions sont incompatibles : le système n’a pas de solution, et ce point n’est pas sur $d$. Les droites sont **strictement parallèles**.

  **2.** Un vecteur directeur de $d_2$ est $(1\,;\,2\,;\,-1)$, non colinéaire à $\vec{u}$ (les premières coordonnées imposeraient un coefficient $1$, mais $2 \neq -1$). On résout

  $$
  \begin{cases} 1 + t = 1 + s \\ 2 - t = -1 + 2s \\ 3t = 4 - s \end{cases}
  \iff
  \begin{cases} t = s \\ 2 - s = -1 + 2s \\ 3t = 4 - s \end{cases}
  \iff
  \begin{cases} t = 1 \\ s = 1 \\ 3 = 3 \end{cases}
  $$

  La première équation donne $t = s$ ; la deuxième devient $2 - s = -1 + 2s$, soit $s = 1$, donc $t = 1$. La troisième équation est alors vérifiée : $3 \times 1 = 3$ et $4 - 1 = 3$. Les droites sont **sécantes**, au point obtenu pour $t = 1$ : $(2\,;\,1\,;\,3)$.

  **3.** Un vecteur directeur de $d_3$ est $(1\,;\,2\,;\,-1)$, non colinéaire à $\vec{u}$. On résout

  $$
  \begin{cases} 1 + t = 2 + s \\ 2 - t = 3 + 2s \\ 3t = -1 - s \end{cases}
  \iff
  \begin{cases} t = 1 + s \\ 1 - s = 3 + 2s \\ 3t = -1 - s \end{cases}
  \iff
  \begin{cases} t = \dfrac{1}{3} \\ s = -\dfrac{2}{3} \\ 1 = -\dfrac{1}{3} \end{cases}
  $$

  La première équation donne $t = 1 + s$ ; la deuxième devient $1 - s = 3 + 2s$, soit $s = -\dfrac{2}{3}$, puis $t = \dfrac{1}{3}$. La troisième équation devient alors $1 = -\dfrac{1}{3}$ : elle n’est pas vérifiée, et le système n’a pas de solution. Les droites n’ont aucun point commun et ne sont pas parallèles : elles sont **non coplanaires**.

  On remarque que $d_2$ et $d_3$ ont le même vecteur directeur : elles sont parallèles entre elles, mais l’une coupe $d$ et l’autre non.

  **À retenir.** Méthode en deux temps : vecteurs directeurs colinéaires ou non, puis recherche d’un point commun avec deux paramètres distincts. La troisième équation du système permet de distinguer les droites sécantes des droites non coplanaires.
---
