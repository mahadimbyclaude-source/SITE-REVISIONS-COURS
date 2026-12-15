---
titre: Calculer un PGCD avec l’algorithme d’Euclide
type: application
notion: PGCD
difficulte: Facile
ordre: 1

enonce: |
  1. Calculer $\operatorname{PGCD}(589\,;\,247)$ à l’aide de l’algorithme d’Euclide.
  2. En déduire la forme irréductible de la fraction $\dfrac{247}{589}$.
  3. Sans calcul, donner $\operatorname{PGCD}(2026\,;\,1013)$ et $\operatorname{PGCD}(2026\,;\,2027)$.

indices:
  - |
    Divise $589$ par $247$, puis $247$ par le reste obtenu, et ainsi de suite. Le PGCD est le dernier reste non nul.
  - |
    $2026 = 2 \times 1013$. Deux entiers consécutifs sont toujours premiers entre eux.

correction: |
  > **1. Démarche.** On remplace à chaque étape le couple $(a\,;\,b)$ par $(b\,;\,r)$, qui a le même PGCD, jusqu’à obtenir un reste nul.

  $$
  \begin{aligned}
  589 &= 247 \times 2 + 95 \\
  247 &= 95 \times 2 + 57 \\
  95 &= 57 \times 1 + 38 \\
  57 &= 38 \times 1 + 19 \\
  38 &= 19 \times 2 + 0
  \end{aligned}
  $$

  Le dernier reste non nul est $19$ : $\operatorname{PGCD}(589\,;\,247) = 19$.

  > **2. Démarche.** On divise le numérateur et le dénominateur par leur PGCD.

  $247 = 19 \times 13$ et $589 = 19 \times 31$, donc $\dfrac{247}{589} = \dfrac{13}{31}$. Cette fraction est irréductible car on a divisé par le PGCD (et $\operatorname{PGCD}(13\,;\,31) = 1$).

  > **3. Démarche.** On utilise les propriétés du PGCD plutôt qu’un calcul.

  $1013$ divise $2026 = 2 \times 1013$, donc $\operatorname{PGCD}(2026\,;\,1013) = 1013$.

  Un diviseur commun à $2026$ et $2027$ divise leur différence $1$ : $\operatorname{PGCD}(2026\,;\,2027) = 1$.

  Conclusion : $\operatorname{PGCD}(589\,;\,247) = 19$, $\dfrac{247}{589} = \dfrac{13}{31}$, $\operatorname{PGCD}(2026\,;\,1013) = 1013$ et $\operatorname{PGCD}(2026\,;\,2027) = 1$.

  **À retenir.** L’algorithme d’Euclide calcule un PGCD en peu d’étapes, même pour de grands nombres, sans chercher les diviseurs. Si $b$ divise $a$, le PGCD est $|b|$ ; deux entiers consécutifs sont premiers entre eux.
---
