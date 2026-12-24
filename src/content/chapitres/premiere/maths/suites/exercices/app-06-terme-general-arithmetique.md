---
titre: Terme général d’une suite arithmétique
type: application
notion: Suites arithmétiques
difficulte: Facile
ordre: 6

enonce: |
  Soit $(u_n)$ la suite arithmétique de premier terme $u_0 = 4$ et de raison $r = 3$.

  1. Calculer $u_1$, $u_2$ et $u_3$.
  2. Exprimer $u_n$ en fonction de $n$.
  3. Calculer $u_{25}$.

indices:
  - |
    Pour passer d’un terme au suivant, on ajoute la raison.
  - |
    Le terme général d’une suite arithmétique est $u_n = u_0 + nr$.

correction: |
  > **1. Démarche.** Dans une suite arithmétique, on passe d’un terme au suivant en **ajoutant** la raison, ici $3$.

  - $u_1 = u_0 + 3 = 4 + 3 = 7$ ;
  - $u_2 = u_1 + 3 = 7 + 3 = 10$ ;
  - $u_3 = u_2 + 3 = 10 + 3 = 13$.

  > **2. Démarche.** Pour aller de $u_0$ à $u_n$, on ajoute $n$ fois la raison. C’est la formule du cours : $u_n = u_0 + nr$.

  Avec $u_0 = 4$ et $r = 3$, pour tout $n \in \N$ :

  $$
  u_n = 4 + n \times 3 = 4 + 3n.
  $$

  *Vérification :* pour $n = 3$, on trouve $4 + 9 = 13$, ce qui correspond bien à $u_3$.

  > **3. Démarche.** On utilise la formule explicite : on remplace $n$ par $25$, ce qui évite de calculer les $24$ termes intermédiaires.

  $$
  u_{25} = 4 + 3 \times 25 = 4 + 75 = 79.
  $$

  **Conclusion.** $u_{25} = 79$.

  **À retenir.** Une suite arithmétique est entièrement déterminée par son premier terme et sa raison : $u_n = u_0 + nr$. Si le premier terme est $u_1$, la formule devient $u_n = u_1 + (n - 1)r$.
---
