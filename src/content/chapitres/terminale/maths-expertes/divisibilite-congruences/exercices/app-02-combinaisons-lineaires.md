---
titre: Utiliser les combinaisons linéaires
type: application
notion: Divisibilité
difficulte: Moyen
ordre: 2

enonce: |
  1. Soit $n$ un entier naturel et $d$ un entier naturel qui divise à la fois $5n + 3$ et $3n + 2$. Montrer que $d = 1$.
  2. Déterminer les entiers naturels $n$ tels que $n + 2$ divise $3n + 11$.

indices:
  - |
    Si $d$ divise deux nombres, il divise toute combinaison linéaire de ces nombres : choisis des coefficients qui font disparaître $n$.
  - |
    Pour la question 2, écris $3n + 11 = 3(n + 2) + 5$. N’oublie pas que $n + 2 \geq 2$.

correction: |
  > **1. Démarche.** On cherche une combinaison linéaire de $5n + 3$ et $3n + 2$ qui élimine $n$ : on multiplie la première par $3$ et la seconde par $5$.

  $d$ divise $3(5n + 3) - 5(3n + 2) = 15n + 9 - 15n - 10 = -1$. Un entier naturel qui divise $-1$ vaut $1$ : $d = 1$.

  > **2. Démarche.** On fait apparaître un multiple de $n + 2$ dans $3n + 11$. Le reste, constant, doit alors être divisible par $n + 2$. On termine par une vérification.

  $3n + 11 = 3(n + 2) + 5$.

  - Si $n + 2 \mid 3n + 11$, comme $n + 2 \mid 3(n + 2)$, il divise la différence $5$. Or $n + 2 \geq 2$ et les diviseurs positifs de $5$ sont $1$ et $5$, donc $n + 2 = 5$, soit $n = 3$.
  - Réciproquement, pour $n = 3$ : $n + 2 = 5$ et $3n + 11 = 20$, et $5 \mid 20$.

  Conclusion : deux entiers de la forme $5n + 3$ et $3n + 2$ n’ont pas d’autre diviseur positif commun que $1$, et le seul entier naturel $n$ tel que $n + 2 \mid 3n + 11$ est $n = 3$.

  **À retenir.** Pour se débarrasser de $n$, on combine les expressions de façon que les termes en $n$ s’annulent. Une condition obtenue par combinaison linéaire est seulement **nécessaire** : on vérifie toujours les candidats.
---
