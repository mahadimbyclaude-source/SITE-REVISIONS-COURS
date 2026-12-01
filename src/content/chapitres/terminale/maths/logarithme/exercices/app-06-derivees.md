---
titre: Dériver des fonctions avec un logarithme
type: application
notion: Dérivées
difficulte: Facile
ordre: 6

enonce: |
  Calculer la dérivée de chacune des fonctions suivantes sur l’intervalle indiqué.

  1. $f_1(x) = x\ln x - x$ sur $\interoo{0}{+\infty}$
  2. $f_2(x) = \dfrac{\ln x}{x}$ sur $\interoo{0}{+\infty}$
  3. $f_3(x) = \ln\left(x^2 + 3\right)$ sur $\R$
  4. $f_4(x) = (\ln x)^2$ sur $\interoo{0}{+\infty}$
  5. $f_5(x) = \ln\left(\mathrm{e}^x + 1\right)$ sur $\R$
  6. $f_6(x) = \ln(x - 1) - \ln(x + 1)$ sur $\interoo{1}{+\infty}$

indices:
  - |
    Repère d’abord la forme de chaque fonction : produit $uv$, quotient $\dfrac{u}{v}$, logarithme d’une fonction $\ln(u)$ ou puissance $u^2$. Formules utiles : $\ln'(x) = \dfrac{1}{x}$ et $\big(\ln(u)\big)' = \dfrac{u'}{u}$.
  - |
    Pour $f_4$, c’est le carré de $u = \ln x$ : $\left(u^2\right)' = 2u'u$. Pour $f_6$, dérive chaque logarithme séparément, puis réduis au même dénominateur.

correction: |
  > **Démarche générale.** Pour chaque fonction, on identifie sa **forme** avant de dériver, car c’est elle qui donne la formule à utiliser. On simplifie ensuite le résultat.

  **1.** C’est un produit $x \times \ln x$, moins $x$. Avec $(uv)' = u'v + uv'$ :

  $$
  f_1'(x) = 1 \times \ln x + x \times \frac{1}{x} - 1 = \ln x + 1 - 1 = \ln x.
  $$

  **2.** C’est un quotient $\dfrac{u}{v}$ avec $u(x) = \ln x$ et $v(x) = x$ :

  $$
  f_2'(x) = \frac{\frac{1}{x} \times x - \ln x \times 1}{x^2} = \frac{1 - \ln x}{x^2}.
  $$

  **3.** C’est $\ln(u)$ avec $u(x) = x^2 + 3$, strictement positive sur $\R$ et $u'(x) = 2x$ :

  $$
  f_3'(x) = \frac{2x}{x^2 + 3}.
  $$

  **4.** C’est $u^2$ avec $u(x) = \ln x$ et $u'(x) = \dfrac{1}{x}$ :

  $$
  f_4'(x) = 2 \times \frac{1}{x} \times \ln x = \frac{2\ln x}{x}.
  $$

  **5.** C’est $\ln(u)$ avec $u(x) = \mathrm{e}^x + 1 > 0$ et $u'(x) = \mathrm{e}^x$ :

  $$
  f_5'(x) = \frac{\mathrm{e}^x}{\mathrm{e}^x + 1}.
  $$

  **6.** C’est une différence de deux $\ln(u)$, avec $x - 1 > 0$ et $x + 1 > 0$ sur $\interoo{1}{+\infty}$ :

  $$
  f_6'(x) = \frac{1}{x - 1} - \frac{1}{x + 1} = \frac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} = \frac{2}{x^2 - 1}.
  $$

  **À retenir.** Ne pas confondre $(\ln x)^2$, qui est un carré (dérivée $\dfrac{2\ln x}{x}$), et $\ln\left(x^2 + 3\right)$, qui est un logarithme d’une fonction (dérivée $\dfrac{u'}{u}$). La formule $\big(\ln(u)\big)' = \dfrac{u'}{u}$ n’est valable que là où $u > 0$.
---
