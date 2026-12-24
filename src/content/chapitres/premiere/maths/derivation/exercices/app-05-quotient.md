---
titre: Dériver un quotient
type: application
notion: Dériver un quotient
difficulte: Facile
ordre: 5
enonce: |
  Calculer la dérivée des fonctions suivantes.

  1. $f(x) = \dfrac{3x - 1}{x + 2}$ sur $\interoo{-2}{+\infty}$
  2. $g(x) = \dfrac{1}{x^2 + 1}$ sur $\R$
indices:
  - |
    Pour $f$, c’est un quotient $\dfrac{u}{v}$ ; pour $g$, c’est l’inverse $\dfrac{1}{v}$ d’une fonction. Vérifie que le dénominateur ne s’annule pas.
  - |
    $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$ et $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$. Pour $f$ : $u(x) = 3x - 1$ et $v(x) = x + 2$.
correction: |
  > **1. Démarche.** $f$ est un **quotient** : on utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$. Il faut d’abord vérifier que le dénominateur ne s’annule pas sur l’intervalle.

  **Étape 1 : dérivabilité.** Les fonctions $x \mapsto 3x - 1$ et $x \mapsto x + 2$ sont dérivables sur $\interoo{-2}{+\infty}$. De plus, si $x > -2$, alors $x + 2 > 0$ : le dénominateur ne s’annule pas. Donc $f$ est dérivable sur $\interoo{-2}{+\infty}$.

  **Étape 2 : on identifie $u$ et $v$.**

  $$
  \begin{array}{ll}
  u(x) = 3x - 1 & \qquad v(x) = x + 2 \\[4pt]
  u'(x) = 3 & \qquad v'(x) = 1
  \end{array}
  $$

  **Étape 3 : on applique la formule.** On garde les parenthèses autour de $3x - 1$, car le signe « $-$ » porte sur tout le produit $uv'$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{3(x + 2) - (3x - 1) \times 1}{(x + 2)^2} \\
  &= \frac{3x + 6 - 3x + 1}{(x + 2)^2} \\
  &= \frac{7}{(x + 2)^2}.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $x > -2$ : $f'(x) = \dfrac{7}{(x + 2)^2}$. On ne développe pas le dénominateur : sous cette forme, on voit tout de suite que $f'(x) > 0$.

  > **2. Démarche.** $g$ est l’**inverse** d’une fonction : on utilise la formule $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$, plus rapide que celle du quotient.

  **Étape 1 : dérivabilité.** On pose $v(x) = x^2 + 1$. C’est une fonction polynôme, dérivable sur $\R$. Pour tout réel $x$, $x^2 \geq 0$, donc $v(x) \geq 1$ : $v$ ne s’annule jamais. Donc $g$ est dérivable sur $\R$.

  **Étape 2 : calcul.** On a $v'(x) = 2x$, donc

  $$
  g'(x) = -\frac{v'(x)}{(v(x))^2} = -\frac{2x}{(x^2 + 1)^2}.
  $$

  **Conclusion.** Pour tout réel $x$ : $g'(x) = -\dfrac{2x}{(x^2 + 1)^2}$.

  *Vérification avec la formule du quotient :* avec $u(x) = 1$ et $u'(x) = 0$, on obtient $\dfrac{0 \times (x^2 + 1) - 1 \times 2x}{(x^2 + 1)^2} = \dfrac{-2x}{(x^2 + 1)^2}$. C’est le même résultat.

  **À retenir.** Dans la formule du quotient, l’ordre compte : c’est $u'v - uv'$, avec un signe « $-$ ». On écrit les parenthèses, on développe le numérateur, et on laisse le dénominateur sous la forme d’un carré, car son signe est évident.
---
