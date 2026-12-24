---
titre: Dériver des fonctions trigonométriques
type: application
notion: Dérivées
difficulte: Facile
ordre: 3

enonce: |
  Calculer la dérivée de chacune des fonctions suivantes, définies sur $\R$.

  1. $f_1(x) = \sin\left(3x - \dfrac{\pi}{4}\right)$
  2. $f_2(x) = \cos^2 x$
  3. $f_3(x) = x\cos x$
  4. $f_4(x) = \dfrac{\sin x}{2 + \cos x}$
  5. $f_5(x) = \mathrm{e}^{\sin x}$
  6. $f_6(x) = \ln(2 + \cos x)$

indices:
  - |
    Identifie la forme de chaque fonction : composée $\sin(u)$, carré $u^2$, produit, quotient, $\mathrm{e}^u$ ou $\ln(u)$. Rappels : $\big(\sin(u)\big)' = u'\cos(u)$ et $\big(\cos(u)\big)' = -u'\sin(u)$.
  - |
    Pour $f_4$, après la formule du quotient, simplifie le numérateur avec $\cos^2 x + \sin^2 x = 1$. Pour $f_6$, vérifie que $2 + \cos x > 0$.

correction: |
  > **Démarche générale.** On repère la forme de chaque fonction, ce qui donne la formule à appliquer, puis on simplifie. On n’oublie pas le facteur $u'$ des composées, ni le signe $-$ de la dérivée de $\cos$.

  **1.** **Forme :** $\sin(u)$, avec $u(x) = 3x - \dfrac{\pi}{4}$ et $u'(x) = 3$. **Formule :** $(\sin u)' = u'\cos u$.

  **Conclusion.** $f_1'(x) = 3\cos\left(3x - \dfrac{\pi}{4}\right)$.

  **2.** **Forme :** $u^2$, avec $u(x) = \cos x$ et $u'(x) = -\sin x$. **Formule :** $\left(u^2\right)' = 2u'u$.

  **Conclusion.** $f_2'(x) = 2 \times (-\sin x) \times \cos x = -2\sin x\cos x$.

  **3.** **Forme :** produit $uv$, avec $u(x) = x$, $u'(x) = 1$, $v(x) = \cos x$ et $v'(x) = -\sin x$. **Formule :** $(uv)' = u'v + uv'$.

  $$
  \begin{aligned}
  f_3'(x) &= 1 \times \cos x + x \times (-\sin x) \\
  &= \cos x - x\sin x.
  \end{aligned}
  $$

  **4.** **Forme :** quotient $\dfrac{u}{v}$, avec $u(x) = \sin x$, $u'(x) = \cos x$, $v(x) = 2 + \cos x$ et $v'(x) = -\sin x$. Le dénominateur ne s’annule pas, car $\cos x \geq -1$ donne $2 + \cos x \geq 1$.

  **Formule :** $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.

  $$
  \begin{aligned}
  f_4'(x) &= \frac{\cos x(2 + \cos x) - \sin x \times (-\sin x)}{(2 + \cos x)^2} \\
  &= \frac{2\cos x + \cos^2 x + \sin^2 x}{(2 + \cos x)^2} \\
  &= \frac{2\cos x + 1}{(2 + \cos x)^2}.
  \end{aligned}
  $$

  À la dernière ligne, on a utilisé $\cos^2 x + \sin^2 x = 1$.

  **5.** **Forme :** $\mathrm{e}^u$, avec $u(x) = \sin x$ et $u'(x) = \cos x$. **Formule :** $\left(\mathrm{e}^u\right)' = u'\mathrm{e}^u$.

  **Conclusion.** $f_5'(x) = \cos x\,\mathrm{e}^{\sin x}$.

  **6.** **Forme :** $\ln(u)$, avec $u(x) = 2 + \cos x$ et $u'(x) = -\sin x$. On a $u(x) \geq 1 > 0$, donc $f_6$ est bien définie et dérivable sur $\R$. **Formule :** $(\ln u)' = \dfrac{u'}{u}$.

  **Conclusion.** $f_6'(x) = \dfrac{-\sin x}{2 + \cos x} = -\dfrac{\sin x}{2 + \cos x}$.

  **À retenir.** Les dérivées des fonctions trigonométriques se combinent avec toutes les formules connues (produit, quotient, composée). Après le calcul, pense à simplifier avec $\cos^2 x + \sin^2 x = 1$.
---
