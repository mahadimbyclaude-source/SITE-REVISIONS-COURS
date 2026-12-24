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
  > **1. Démarche.** Hors de $2$, il n’y a pas de problème. On écrit la condition de continuité en $2$ : elle donne une équation dont l’inconnue est $a$.

  **Étape 1 : hors du raccord.** Sur $\interoo{-\infty}{2}$ et sur $\interoo{2}{+\infty}$, $f$ est un polynôme, donc $f$ est continue, quel que soit $a$.

  **Étape 2 : au point $2$.** On a $f(2) = 2^2 + a = 4 + a$, et :

  $$
  \begin{aligned}
  \lim_{x \to 2^-} f(x) &= \lim_{x \to 2^-} (x^2 + a) = 4 + a \\
  \lim_{x \to 2^+} f(x) &= \lim_{x \to 2^+} (ax - 1) = 2a - 1
  \end{aligned}
  $$

  **Étape 3 : condition.** $f$ est continue en $2$ si et seulement si ces valeurs sont égales :

  $$
  \begin{aligned}
  4 + a = 2a - 1 &\iff 4 + 1 = 2a - a \\
  &\iff a = 5.
  \end{aligned}
  $$

  **Conclusion.** $f$ est continue sur $\R$ si et seulement si $a = 5$.

  *Vérification :* pour $a = 5$, les deux morceaux donnent $4 + 5 = 9$ et $2 \times 5 - 1 = 9$.

  > **2.a. Démarche.** On fait la même étude au point $0$, et on constate que $m$ disparaît du calcul.

  **Étape 1 : hors du raccord.** Sur $\interoo{-\infty}{0}$, $g$ est la fonction exponentielle ; sur $\interoo{0}{+\infty}$, c’est une fonction affine. Elle est donc continue sur ces deux intervalles.

  **Étape 2 : au point $0$.** On a $g(0) = \mathrm{e}^0 = 1$, et :

  $$
  \begin{aligned}
  \lim_{x \to 0^-} g(x) &= \lim_{x \to 0^-} \mathrm{e}^x \\
  &= 1 \\
  \lim_{x \to 0^+} g(x) &= \lim_{x \to 0^+} (mx + 1) \\
  &= m \times 0 + 1 \\
  &= 1
  \end{aligned}
  $$

  Les trois valeurs sont égales, quel que soit $m$.

  **Conclusion.** $g$ est continue sur $\R$ pour tout réel $m$.

  > **2.b. Démarche.** $g$ est dérivable en $0$ si son taux d’accroissement a une limite finie quand $h$ tend vers $0$. La formule change selon le signe de $h$ : on calcule les deux cas, puis on demande que les limites soient égales.

  **Étape 1 : cas $h > 0$.** On utilise $g(h) = mh + 1$ :

  $$
  \begin{aligned}
  \frac{g(h) - g(0)}{h} &= \frac{mh + 1 - 1}{h} \\
  &= \frac{mh}{h} \\
  &= m.
  \end{aligned}
  $$

  Ce taux tend vers $m$.

  **Étape 2 : cas $h < 0$.** On utilise $g(h) = \mathrm{e}^h$ :

  $$
  \frac{g(h) - g(0)}{h} = \frac{\mathrm{e}^h - 1}{h}.
  $$

  C’est le taux d’accroissement de l’exponentielle en $0$ : il tend vers $\exp'(0) = \mathrm{e}^0 = 1$.

  **Étape 3 : condition.** Le taux a une limite en $0$ si et seulement si $m = 1$.

  **Conclusion.** $g$ est dérivable en $0$ si et seulement si $m = 1$. Pour les autres valeurs de $m$, $g$ est continue en $0$ sans y être dérivable : la courbe forme un angle.

  **À retenir.** « Continue » demande que les morceaux se **rejoignent** ; « dérivable » demande en plus qu’ils se rejoignent avec la **même pente**.
---
