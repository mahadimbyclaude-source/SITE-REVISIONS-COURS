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

  L’élève a $X$ bonnes réponses et $10 - X$ mauvaises :

  $$
  N = 2X - 0,5(10 - X) = 2X - 5 + 0,5X = 2,5X - 5.
  $$

  > **1.b. Démarche.** $N$ est une fonction affine de $X$ : on applique les formules de la transformation affine avec $a = 2,5$ et $b = -5$.

  $E(N) = 2,5 \times 6 - 5 = 10$, $V(N) = 2,5^2 \times 1,5^2 = 6,25 \times 2,25 = 14,0625$ et $\sigma(N) = 2,5 \times 1,5 = 3,75$.

  En moyenne, l’élève obtient $10$ points, avec des notes assez dispersées autour de cette moyenne.

  > **2. Démarche.** Le salaire est une fonction affine du nombre de contrats : $S = 80C + 1\,500$.

  $E(S) = 80 \times 12 + 1\,500 = 2\,460$ € et $\sigma(S) = 80 \times 3 = 240$ €. Le salaire fixe ne change pas l’écart-type : il décale toutes les valeurs de la même quantité.

  > **3. Démarche.** On écrit $5 - X$ sous la forme $aX + b$ et on applique $\sigma(aX + b) = |a|\,\sigma(X)$.

  $5 - X = -X + 5$, donc $a = -1$ et $b = 5$ : $\sigma(5 - X) = |-1| \times \sigma(X) = 1,5$. La constante $5$ ne modifie pas la dispersion, et le signe $-$ non plus : l’élève a appliqué au calcul de l’écart-type la règle de l’espérance.

  **À retenir.** Pour $Y = aX + b$ : l’espérance suit la même transformation ($aE(X) + b$), mais la constante $b$ disparaît de la variance et de l’écart-type, et le coefficient devient $a^2$ (variance) ou $|a|$ (écart-type).
---
