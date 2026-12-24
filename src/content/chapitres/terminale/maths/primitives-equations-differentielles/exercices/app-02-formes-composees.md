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

  **1.** **Étape 1 : choix de $u$.** On pose $u(x) = x^2 + 1$, donc $u'(x) = 2x$. Alors $f_1 = u'u^3$.

  **Étape 2 : primitive.** Une primitive de $u'u^3$ est $\dfrac{u^4}{4}$.

  **Conclusion.** $F_1(x) = \dfrac{\left(x^2 + 1\right)^4}{4}$.

  *Vérification :* $F_1'(x) = \dfrac{4 \times 2x\left(x^2 + 1\right)^3}{4} = 2x\left(x^2 + 1\right)^3$.

  **2.** **Étape 1 : choix de $u$.** On pose $u(x) = x^2 + 1$, donc $u'(x) = 2x$. Au numérateur, on a $x = \dfrac{1}{2} \times 2x$, donc $f_2 = \dfrac{1}{2} \times \dfrac{u'}{u}$.

  **Étape 2 : primitive.** $u(x) = x^2 + 1 > 0$, donc une primitive de $\dfrac{u'}{u}$ est $\ln(u)$.

  **Conclusion.** $F_2(x) = \dfrac{1}{2}\ln\left(x^2 + 1\right)$.

  *Vérification :* $F_2'(x) = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1} = \dfrac{x}{x^2 + 1}$.

  **3.** **Étape 1 : choix de $u$.** On pose $u(x) = x^2$, donc $u'(x) = 2x$. Comme $3x = \dfrac{3}{2} \times 2x$, on a $f_3 = \dfrac{3}{2} \times u'\mathrm{e}^u$.

  **Étape 2 : primitive.** Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$.

  **Conclusion.** $F_3(x) = \dfrac{3}{2}\mathrm{e}^{x^2}$.

  *Vérification :* $F_3'(x) = \dfrac{3}{2} \times 2x\,\mathrm{e}^{x^2} = 3x\,\mathrm{e}^{x^2}$.

  **4.** **Étape 1 : choix de $u$.** On pose $u(x) = 3x$, donc $u'(x) = 3$. Alors $f_4 = \dfrac{1}{3} \times u'\cos(u)$.

  **Étape 2 : primitive.** Une primitive de $u'\cos(u)$ est $\sin(u)$.

  **Conclusion.** $F_4(x) = \dfrac{1}{3}\sin(3x)$.

  *Vérification :* $F_4'(x) = \dfrac{1}{3} \times 3\cos(3x) = \cos(3x)$.

  **5.** **Étape 1 : choix de $u$.** On pose $u(x) = x^2 + x + 1$, donc $u'(x) = 2x + 1$. Alors $f_5 = \dfrac{u'}{u^2}$. La fonction $u$ ne s’annule pas, car son discriminant est $1 - 4 = -3 < 0$.

  **Étape 2 : primitive.** Une primitive de $\dfrac{u'}{u^2}$ est $-\dfrac{1}{u}$.

  **Conclusion.** $F_5(x) = -\dfrac{1}{x^2 + x + 1}$.

  *Vérification :* la dérivée de $\dfrac{1}{u}$ est $-\dfrac{u'}{u^2}$, donc $F_5' = \dfrac{u'}{u^2} = f_5$.

  **6.** **Étape 1 : choix de $u$.** On pose $u(x) = 2x + 1$, strictement positif sur l’intervalle, et $u'(x) = 2$. Alors $f_6 = \dfrac{1}{2} \times \dfrac{u'}{\sqrt{u}}$.

  **Étape 2 : primitive.** Une primitive de $\dfrac{u'}{\sqrt{u}}$ est $2\sqrt{u}$, donc une primitive de $f_6$ est $\dfrac{1}{2} \times 2\sqrt{u} = \sqrt{u}$.

  **Conclusion.** $F_6(x) = \sqrt{2x + 1}$.

  *Vérification :* $F_6'(x) = \dfrac{2}{2\sqrt{2x + 1}} = \dfrac{1}{\sqrt{2x + 1}}$.

  **7.** **Étape 1 : choix de $u$.** On pose $u(x) = \ln x$, donc $u'(x) = \dfrac{1}{x}$. Alors $f_7(x) = \dfrac{1}{x} \times \ln x$, c’est-à-dire $f_7 = u' \times u$.

  **Étape 2 : primitive.** Une primitive de $u'u$ est $\dfrac{u^2}{2}$.

  **Conclusion.** $F_7(x) = \dfrac{(\ln x)^2}{2}$.

  *Vérification :* $F_7'(x) = \dfrac{2 \times \frac{1}{x} \times \ln x}{2} = \dfrac{\ln x}{x}$.

  **À retenir.** Pour reconnaître une forme composée, on cherche $u$ dont la dérivée est en facteur. Une constante manquante s’ajuste ($x\,\mathrm{e}^{x^2} = \dfrac{1}{2} \times 2x\,\mathrm{e}^{x^2}$), mais une fonction de $x$ manquante ne s’ajuste pas.
---
