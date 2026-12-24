---
titre: Nombre dérivé à partir du taux de variation
type: application
notion: Nombre dérivé
difficulte: Moyen
ordre: 1
enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^2 - 3x$.

  1. Montrer que, pour tout réel $h \neq 0$ : $\dfrac{f(2 + h) - f(2)}{h} = h + 1$.
  2. En déduire que $f$ est dérivable en $2$ et donner $f'(2)$.
indices:
  - |
    Calcule séparément $f(2 + h)$ et $f(2)$, puis simplifie la différence avant de diviser par $h$.
  - |
    $f(2 + h) = (2 + h)^2 - 3(2 + h)$ : développe avec $(2 + h)^2 = 4 + 4h + h^2$. Ensuite, regarde vers quoi tend $h + 1$ quand $h$ tend vers $0$.
correction: |
  > **1. Démarche.** Le quotient demandé est le **taux de variation** de $f$ entre $2$ et $2 + h$. On calcule d’abord les deux images $f(2 + h)$ et $f(2)$, puis leur différence, et on divise par $h$ seulement à la fin.

  **Étape 1 : calcul de $f(2 + h)$.** On remplace **chaque** $x$ par $(2 + h)$, en gardant les parenthèses, puis on développe avec l’identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$ :

  $$
  \begin{aligned}
  f(2 + h) &= (2 + h)^2 - 3(2 + h) \\
  &= 4 + 4h + h^2 - 6 - 3h \\
  &= h^2 + h - 2.
  \end{aligned}
  $$

  **Étape 2 : calcul de $f(2)$.**

  $$
  f(2) = 2^2 - 3 \times 2 = 4 - 6 = -2.
  $$

  **Étape 3 : calcul de la différence.** Attention au signe : on soustrait un nombre négatif.

  $$
  \begin{aligned}
  f(2 + h) - f(2) &= h^2 + h - 2 - (-2) \\
  &= h^2 + h - 2 + 2 \\
  &= h^2 + h.
  \end{aligned}
  $$

  **Étape 4 : division par $h$.** On factorise le numérateur par $h$. Comme $h \neq 0$, on peut simplifier par $h$ :

  $$
  \begin{aligned}
  \frac{f(2 + h) - f(2)}{h} &= \frac{h^2 + h}{h} \\
  &= \frac{h(h + 1)}{h} \\
  &= h + 1.
  \end{aligned}
  $$

  On a bien montré que, pour tout réel $h \neq 0$, $\dfrac{f(2 + h) - f(2)}{h} = h + 1$.

  > **2. Démarche.** Par définition, $f$ est dérivable en $2$ si son taux de variation entre $2$ et $2 + h$ tend vers un **nombre réel** quand $h$ tend vers $0$. Ce nombre est alors $f'(2)$.

  D’après la question 1, le taux de variation est égal à $h + 1$. Quand $h$ tend vers $0$, $h + 1$ tend vers $0 + 1 = 1$, qui est bien un nombre réel :

  $$
  \begin{aligned}
  \lim_{h \to 0} \frac{f(2 + h) - f(2)}{h} &= \lim_{h \to 0}\,(h + 1) \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** La fonction $f$ est dérivable en $2$ et $f'(2) = 1$.

  *Vérification avec les formules de dérivation :* $f'(x) = 2x - 3$, donc $f'(2) = 2 \times 2 - 3 = 1$. On retrouve le même résultat.

  **À retenir.** Pour calculer un nombre dérivé avec la définition : on calcule $f(a + h)$, on soustrait $f(a)$, on factorise par $h$ pour simplifier, puis on fait tendre $h$ vers $0$. On ne remplace jamais $h$ par $0$ avant d’avoir simplifié, sinon on obtient « $\dfrac{0}{0}$ ».
---
