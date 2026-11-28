---
titre: Choisir un paramètre pour rendre une fonction continue
type: application
notion: Continuité en un point
difficulte: Moyen
ordre: 2

enonce: |
  1. Soit $a$ un réel et $f$ la fonction définie sur $\R$ par :

     $$
     f(x) = \begin{cases} x^2 + a & \text{si } x \leq 2 \\ ax - 1 & \text{si } x > 2 \end{cases}
     $$

     Déterminer la valeur de $a$ pour laquelle $f$ est continue sur $\R$.
  2. Soit $m$ un réel et $g$ la fonction définie sur $\R$ par :

     $$
     g(x) = \begin{cases} \mathrm{e}^x & \text{si } x \leq 0 \\ mx + 1 & \text{si } x > 0 \end{cases}
     $$

     1. Montrer que $g$ est continue sur $\R$, quelle que soit la valeur de $m$.
     2. Pour $h \neq 0$, calculer le taux d’accroissement $\dfrac{g(h) - g(0)}{h}$, d’abord pour $h > 0$, puis pour $h < 0$. En déduire la valeur de $m$ pour laquelle $g$ est dérivable en $0$.

indices:
  - |
    Question 1 : écris que $f(2)$ est égale à la limite à droite en $2$ ; tu obtiens une équation d’inconnue $a$.
  - |
    Question 2.b : pour $h < 0$, reconnais le taux d’accroissement de l’exponentielle en $0$, qui tend vers $\exp'(0) = 1$. La fonction est dérivable en $0$ si les limites à gauche et à droite du taux sont égales.

correction: |
  **1.** Sur $\interoo{-\infty}{2}$ et sur $\interoo{2}{+\infty}$, $f$ est un polynôme, donc continue. En $2$ :

  - $f(2) = 4 + a$, et c’est aussi la limite à gauche : $\lim\limits_{x \to 2^-} (x^2 + a) = 4 + a$ ;
  - à droite : $\lim\limits_{x \to 2^+} (ax - 1) = 2a - 1$.

  La fonction $f$ est continue en $2$ si et seulement si $4 + a = 2a - 1$, c’est-à-dire $a = 5$. Pour $a = 5$, $f$ est continue sur $\R$.

  **2.a.** Sur $\interoo{-\infty}{0}$, $g$ est l’exponentielle, et sur $\interoo{0}{+\infty}$, une fonction affine : $g$ est continue sur ces deux intervalles. En $0$ : $g(0) = \mathrm{e}^0 = 1$, $\lim\limits_{x \to 0^-} \mathrm{e}^x = 1$ et $\lim\limits_{x \to 0^+} (mx + 1) = 1$. Les trois valeurs sont égales, donc $g$ est continue en $0$, et sur $\R$, pour tout réel $m$.

  **2.b.** Si $h > 0$ : $\dfrac{g(h) - g(0)}{h} = \dfrac{mh + 1 - 1}{h} = m$, qui tend vers $m$ quand $h$ tend vers $0$.

  Si $h < 0$ : $\dfrac{g(h) - g(0)}{h} = \dfrac{\mathrm{e}^h - 1}{h}$. C’est le taux d’accroissement de l’exponentielle en $0$, qui tend vers $\exp'(0) = 1$.

  La fonction $g$ est dérivable en $0$ si et seulement si les deux limites sont égales, c’est-à-dire $m = 1$. Pour toute autre valeur de $m$, $g$ est continue en $0$ mais pas dérivable : la courbe forme un angle.
---
