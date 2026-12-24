---
titre: Changer de barème
type: application
notion: Transformation affine
difficulte: Moyen
ordre: 10

enonce: |
  1. Un QCM comporte $10$ questions. Un élève répond à toutes les questions ; on note $X$ son nombre de bonnes réponses. On admet que $E(X) = 6$ et $\sigma(X) = 1,5$. Chaque bonne réponse rapporte $2$ points, chaque mauvaise réponse en retire $0,5$.
     1. Exprimer la note $N$ de l’élève en fonction de $X$, et montrer que $N = 2,5X - 5$.
     2. Calculer $E(N)$, $V(N)$ et $\sigma(N)$.
  2. Un commercial reçoit chaque mois un salaire fixe de $1\,500$ € et une prime de $80$ € par contrat signé. Le nombre $C$ de contrats signés en un mois a pour espérance $12$ et pour écart-type $3$. Calculer l’espérance et l’écart-type de son salaire mensuel $S$.
  3. Un élève affirme : « Si $\sigma(X) = 1,5$, alors $\sigma(5 - X) = 5 - 1,5 = 3,5$. » Corriger son erreur.

indices:
  - |
    Il y a $X$ bonnes réponses et $10 - X$ mauvaises. Puis $E(aX + b) = aE(X) + b$, $V(aX + b) = a^2V(X)$ et $\sigma(aX + b) = |a|\,\sigma(X)$.
  - |
    $S = 80C + 1\,500$. Pour la question 3, $5 - X = -X + 5$ : ici $a = -1$.

correction: |
  > **1.a. Démarche.** On compte les points gagnés et les points perdus, puis on développe.

  **Étape 1 : nombre de mauvaises réponses.** L’élève répond aux $10$ questions et donne $X$ bonnes réponses, donc $10 - X$ mauvaises réponses.

  **Étape 2 : note.** Il gagne $2$ points par bonne réponse et perd $0{,}5$ point par mauvaise réponse :

  $$
  \begin{aligned}
  N &= 2 \times X - 0{,}5 \times (10 - X) \\
  &= 2X - 5 + 0{,}5X \\
  &= 2{,}5X - 5.
  \end{aligned}
  $$

  *Vérification :* avec $10$ bonnes réponses, $N = 25 - 5 = 20$ ; avec $0$ bonne réponse, $N = -5$.

  > **1.b. Démarche.** $N$ est une fonction affine de $X$ : on applique les formules de la transformation affine avec $a = 2{,}5$ et $b = -5$.

  **Étape 1 : espérance.** Comme $E(aX + b) = a\,E(X) + b$ :

  $$
  \begin{aligned}
  E(N) &= 2{,}5 \times 6 - 5 \\
  &= 15 - 5 \\
  &= 10.
  \end{aligned}
  $$

  **Étape 2 : variance.** On a $V(X) = \sigma(X)^2 = 1{,}5^2 = 2{,}25$ et $V(aX + b) = a^2\,V(X)$ :

  $$
  \begin{aligned}
  V(N) &= 2{,}5^2 \times 2{,}25 \\
  &= 6{,}25 \times 2{,}25 \\
  &= 14{,}0625.
  \end{aligned}
  $$

  **Étape 3 : écart-type.** Comme $\sigma(aX + b) = |a|\,\sigma(X)$ :

  $$
  \sigma(N) = 2{,}5 \times 1{,}5 = 3{,}75.
  $$

  *Vérification :* $3{,}75^2 = 14{,}0625$.

  **Conclusion.** En moyenne, l’élève obtient $10$ points, avec un écart-type de $3{,}75$ points : ses notes sont assez dispersées autour de cette moyenne.

  > **2. Démarche.** Le salaire est une fonction affine du nombre de contrats : $S = 80C + 1\,500$.

  **Étape 1 : expression de $S$.** Le salaire est la somme du fixe et des primes : $S = 80C + 1\,500$. C’est une fonction affine de $C$, avec $a = 80$ et $b = 1\,500$.

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(S) &= 80 \times E(C) + 1\,500 \\
  &= 80 \times 12 + 1\,500 \\
  &= 960 + 1\,500 \\
  &= 2\,460.
  \end{aligned}
  $$

  **Étape 3 : écart-type.**

  $$
  \begin{aligned}
  \sigma(S) &= |80| \times \sigma(C) \\
  &= 80 \times 3 \\
  &= 240.
  \end{aligned}
  $$

  **Conclusion.** Le salaire mensuel a pour espérance $2\,460$ € et pour écart-type $240$ €. Le fixe de $1\,500$ € ne change pas l’écart-type : il décale toutes les valeurs de la même quantité.

  > **3. Démarche.** On écrit $5 - X$ sous la forme $aX + b$ et on applique $\sigma(aX + b) = |a|\,\sigma(X)$.

  **Étape 1 : forme affine.** $5 - X = (-1) \times X + 5$, donc $a = -1$ et $b = 5$.

  **Étape 2 : écart-type.**

  $$
  \begin{aligned}
  \sigma(5 - X) &= |-1| \times \sigma(X) \\
  &= 1 \times 1{,}5 \\
  &= 1{,}5.
  \end{aligned}
  $$

  **Conclusion.** $\sigma(5 - X) = 1{,}5$, et non $3{,}5$. L’élève a appliqué à l’écart-type la règle de l’espérance, $E(5 - X) = 5 - E(X)$. Or la constante $5$ ne modifie pas la dispersion, et le signe $-$ non plus : il retourne les valeurs sans changer leurs écarts.

  **À retenir.** Pour $Y = aX + b$ : l’espérance suit la même transformation ($aE(X) + b$), mais la constante $b$ disparaît de la variance et de l’écart-type, et le coefficient devient $a^2$ (variance) ou $|a|$ (écart-type).
---
