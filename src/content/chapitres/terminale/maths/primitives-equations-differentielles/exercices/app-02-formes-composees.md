---
titre: Reconnaître une forme composée
type: application
notion: Primitives
difficulte: Moyen
ordre: 2

enonce: |
  Déterminer une primitive de chacune des fonctions suivantes sur l’intervalle indiqué.

  1. $f_1(x) = 2x\left(x^2 + 1\right)^3$ sur $\R$
  2. $f_2(x) = \dfrac{x}{x^2 + 1}$ sur $\R$
  3. $f_3(x) = 3x\,\mathrm{e}^{x^2}$ sur $\R$
  4. $f_4(x) = \cos(3x)$ sur $\R$
  5. $f_5(x) = \dfrac{2x + 1}{\left(x^2 + x + 1\right)^2}$ sur $\R$
  6. $f_6(x) = \dfrac{1}{\sqrt{2x + 1}}$ sur $\interoo{-\frac{1}{2}}{+\infty}$
  7. $f_7(x) = \dfrac{\ln x}{x}$ sur $\interoo{0}{+\infty}$

indices:
  - |
    Pour chaque fonction, repère une fonction $u$ dont la dérivée $u'$ apparaît en facteur (éventuellement à une constante près). Formes utiles : $u'u^n$, $\dfrac{u'}{u}$, $u'\mathrm{e}^u$, $u'\cos(u)$, $\dfrac{u'}{u^2}$, $\dfrac{u'}{\sqrt{u}}$.
  - |
    Pour $f_7$, pose $u(x) = \ln x$ : alors $u'(x) = \dfrac{1}{x}$ et $f_7 = u'u$. Pour $f_5$, remarque que $x^2 + x + 1$ ne s’annule pas ($\Delta < 0$).

correction: |
  > **Démarche générale.** On cherche une fonction $u$ « à l’intérieur » dont la dérivée apparaît en facteur. S’il manque une constante, on l’ajuste en multipliant et divisant. On termine toujours par une vérification en dérivant.

  **1.** Avec $u(x) = x^2 + 1$, $u'(x) = 2x$ : $f_1 = u'u^3$, de primitive $\dfrac{u^4}{4}$. Donc $F_1(x) = \dfrac{\left(x^2 + 1\right)^4}{4}$.

  **2.** Avec $u(x) = x^2 + 1 > 0$, $u'(x) = 2x$ : $f_2 = \dfrac{1}{2} \times \dfrac{u'}{u}$. Donc $F_2(x) = \dfrac{1}{2}\ln\left(x^2 + 1\right)$.

  **3.** Avec $u(x) = x^2$, $u'(x) = 2x$ : $f_3 = \dfrac{3}{2} \times u'\mathrm{e}^u$. Donc $F_3(x) = \dfrac{3}{2}\mathrm{e}^{x^2}$.

  **4.** Avec $u(x) = 3x$, $u'(x) = 3$ : $f_4 = \dfrac{1}{3} \times u'\cos(u)$. Donc $F_4(x) = \dfrac{1}{3}\sin(3x)$.

  **5.** Avec $u(x) = x^2 + x + 1$, $u'(x) = 2x + 1$, et $u$ ne s’annule pas (discriminant $1 - 4 < 0$) : $f_5 = \dfrac{u'}{u^2} = u'u^{-2}$, de primitive $\dfrac{u^{-1}}{-1} = -\dfrac{1}{u}$. Donc $F_5(x) = -\dfrac{1}{x^2 + x + 1}$.

  **6.** Avec $u(x) = 2x + 1 > 0$ sur l’intervalle, $u'(x) = 2$ : $f_6 = \dfrac{1}{2} \times \dfrac{u'}{\sqrt{u}}$, de primitive $\dfrac{1}{2} \times 2\sqrt{u}$. Donc $F_6(x) = \sqrt{2x + 1}$.

  **7.** Avec $u(x) = \ln x$, $u'(x) = \dfrac{1}{x}$ : $f_7 = u' \times u$, de primitive $\dfrac{u^2}{2}$. Donc $F_7(x) = \dfrac{(\ln x)^2}{2}$.

  **À retenir.** Pour reconnaître une forme composée, on cherche $u$ dont la dérivée est en facteur. Une constante manquante s’ajuste ($x\,\mathrm{e}^{x^2} = \dfrac{1}{2} \times 2x\,\mathrm{e}^{x^2}$), mais une fonction de $x$ manquante ne s’ajuste pas.
---
