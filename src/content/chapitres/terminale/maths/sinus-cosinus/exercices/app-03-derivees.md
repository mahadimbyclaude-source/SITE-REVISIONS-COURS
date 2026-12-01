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

  **1.** C’est $\sin(u)$ avec $u(x) = 3x - \dfrac{\pi}{4}$ et $u'(x) = 3$ : $f_1'(x) = 3\cos\left(3x - \dfrac{\pi}{4}\right)$.

  **2.** C’est $u^2$ avec $u(x) = \cos x$ et $u'(x) = -\sin x$ : $f_2'(x) = 2 \times (-\sin x) \times \cos x = -2\sin x\cos x$.

  **3.** C’est un produit : $f_3'(x) = 1 \times \cos x + x \times (-\sin x) = \cos x - x\sin x$.

  **4.** C’est un quotient, avec $u(x) = \sin x$, $v(x) = 2 + \cos x$ (qui ne s’annule pas car $\cos x \geq -1$), $u'(x) = \cos x$ et $v'(x) = -\sin x$ :

  $$
  f_4'(x) = \frac{\cos x(2 + \cos x) - \sin x \times (-\sin x)}{(2 + \cos x)^2} = \frac{2\cos x + \cos^2 x + \sin^2 x}{(2 + \cos x)^2} = \frac{2\cos x + 1}{(2 + \cos x)^2}.
  $$

  **5.** C’est $\mathrm{e}^u$ avec $u(x) = \sin x$ : $f_5'(x) = \cos x\,\mathrm{e}^{\sin x}$.

  **6.** C’est $\ln(u)$ avec $u(x) = 2 + \cos x \geq 1 > 0$ et $u'(x) = -\sin x$ : $f_6'(x) = -\dfrac{\sin x}{2 + \cos x}$.

  **À retenir.** Les dérivées des fonctions trigonométriques se combinent avec toutes les formules connues (produit, quotient, composée). Après le calcul, pense à simplifier avec $\cos^2 x + \sin^2 x = 1$.
---
