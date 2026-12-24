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

  **Étape 1 : divisions successives.** À chaque étape, on divise l’ancien diviseur par le reste :

  $$
  \begin{aligned}
  589 &= 247 \times 2 + 95 \\
  247 &= 95 \times 2 + 57 \\
  95 &= 57 \times 1 + 38 \\
  57 &= 38 \times 1 + 19 \\
  38 &= 19 \times 2 + 0
  \end{aligned}
  $$

  **Étape 2 : lecture.** Le PGCD est le dernier reste non nul.

  **Conclusion.** $\operatorname{PGCD}(589\,;\,247) = 19$.

  > **2. Démarche.** On divise le numérateur et le dénominateur par leur PGCD.

  **Étape 1 : diviser par le PGCD.** $247 = 19 \times 13$ et $589 = 19 \times 31$ :

  $$
  \frac{247}{589} = \frac{19 \times 13}{19 \times 31} = \frac{13}{31}.
  $$

  **Étape 2 : justification.** On a divisé par le PGCD, donc $\operatorname{PGCD}(13\,;\,31) = 1$.

  **Conclusion.** La forme irréductible de $\dfrac{247}{589}$ est $\dfrac{13}{31}$.

  > **3. Démarche.** On utilise les propriétés du PGCD plutôt qu’un calcul.

  **Premier PGCD.** $2026 = 2 \times 1013$, donc $1013$ divise $2026$. Le plus grand diviseur commun est alors $1013$ lui-même : $\operatorname{PGCD}(2026\,;\,1013) = 1013$.

  **Second PGCD.** Un diviseur commun à $2026$ et $2027$ divise leur différence $2027 - 2026 = 1$. Le seul diviseur positif de $1$ est $1$ : $\operatorname{PGCD}(2026\,;\,2027) = 1$.

  **À retenir.** L’algorithme d’Euclide calcule un PGCD en peu d’étapes, même pour de grands nombres, sans chercher les diviseurs. Si $b$ divise $a$, le PGCD est $|b|$ ; deux entiers consécutifs sont premiers entre eux.
---
