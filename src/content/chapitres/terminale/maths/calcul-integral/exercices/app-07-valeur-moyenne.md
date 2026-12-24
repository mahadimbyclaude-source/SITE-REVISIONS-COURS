---
titre: Valeur moyenne d’une fonction
type: application
notion: Valeur moyenne
difficulte: Facile
ordre: 7

enonce: |
  1. Calculer la valeur moyenne de $f(x) = x^2$ sur $\interff{0}{3}$.
  2. Calculer la valeur moyenne de $g(x) = \dfrac{1}{x}$ sur $\interff{1}{\mathrm{e}}$, puis en donner une valeur approchée à $0,01$ près.
  3. Un mobile se déplace en ligne droite avec la vitesse $v(t) = 3t^2$ (en m·s⁻¹), pour $t \in \interff{0}{2}$ (en secondes).
     1. Quelle distance parcourt-il entre $t = 0$ et $t = 2$ ?
     2. Quelle est sa vitesse moyenne sur cet intervalle ?
  4. Un jour de printemps, la température extérieure (en °C) à l’instant $t$ (en heures, de $6$ h à $18$ h) est modélisée par $\theta(t) = 15 + 5\sin\left(\dfrac{\pi(t - 6)}{12}\right)$. Calculer la température moyenne entre $6$ h et $18$ h, arrondie au dixième.

indices:
  - |
    La valeur moyenne de $f$ sur $\interff{a}{b}$ est $\mu = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,\mathrm{d}x$. La distance parcourue est l’intégrale de la vitesse (la position est une primitive de la vitesse).
  - |
    Pour la question 4, l’intervalle est $\interff{6}{18}$, de longueur $12$. Une primitive de $\sin\left(\dfrac{\pi(t - 6)}{12}\right)$ est $-\dfrac{12}{\pi}\cos\left(\dfrac{\pi(t - 6)}{12}\right)$.

correction: |
  > **Démarche générale.** On applique la formule $\mu = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,\mathrm{d}x$ : on calcule l’intégrale, puis on divise par la **longueur** de l’intervalle. On contrôle que le résultat est compris entre le minimum et le maximum de la fonction.

  **1.** **Étape 1 : intégrale.** $\displaystyle\int_0^3 x^2\,\mathrm{d}x = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9$.

  **Étape 2 : division par la longueur.** L’intervalle a pour longueur $3 - 0 = 3$, donc $\mu = \dfrac{1}{3} \times 9 = 3$.

  **Conclusion.** La valeur moyenne de $f$ sur $\interff{0}{3}$ est $3$.

  *Vérification :* $3$ est bien entre $f(0) = 0$ et $f(3) = 9$. Ce n’est pas la moyenne $\dfrac{0 + 9}{2} = 4{,}5$ des valeurs aux bornes.

  **2.** **Étape 1 : intégrale.** $\displaystyle\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x = \Big[\ln x\Big]_1^{\mathrm{e}} = \ln \mathrm{e} - \ln 1 = 1$.

  **Étape 2 : division par la longueur.** L’intervalle a pour longueur $\mathrm{e} - 1$.

  **Conclusion.** $\mu = \dfrac{1}{\mathrm{e} - 1} \approx 0{,}58$.

  *Vérification :* $g$ décroît de $1$ à $\dfrac{1}{\mathrm{e}} \approx 0{,}37$, et $0{,}58$ est bien entre les deux.

  > **3. Démarche.** La position $x(t)$ est une primitive de la vitesse : la distance parcourue entre $0$ et $2$ (la vitesse est positive) est $x(2) - x(0)$, c’est-à-dire l’intégrale de $v$. La vitesse moyenne est la distance divisée par la durée : c’est exactement la valeur moyenne de $v$.

  **3.a.** La vitesse est positive, donc la distance parcourue est l’intégrale de $v$ :

  $$
  \begin{aligned}
  d &= \int_0^2 3t^2\,\mathrm{d}t \\
  &= \Big[t^3\Big]_0^2 \\
  &= 2^3 - 0^3 \\
  &= 8.
  \end{aligned}
  $$

  Le mobile parcourt $8$ m.

  **3.b.** La durée est $2 - 0 = 2$ s, donc $v_\text{moy} = \dfrac{8}{2} = 4$ m·s⁻¹.

  > **4. Démarche.** On applique la formule sur $\interff{6}{18}$, en séparant la constante $15$ (linéarité) et en intégrant le sinus avec une forme composée $u'\sin(u)$, où $u(t) = \dfrac{\pi(t - 6)}{12}$ et $u'(t) = \dfrac{\pi}{12}$.

  **Étape 1 : intégrale du sinus.** Il manque le facteur $u'(t) = \dfrac{\pi}{12}$, on multiplie donc par $\dfrac{12}{\pi}$. Quand $t = 18$, $u(t) = \pi$ ; quand $t = 6$, $u(t) = 0$ :

  $$
  \begin{aligned}
  & \int_6^{18} \sin\left(\frac{\pi(t - 6)}{12}\right)\mathrm{d}t \\
  =\ & \left[-\frac{12}{\pi}\cos\left(\frac{\pi(t - 6)}{12}\right)\right]_6^{18} \\
  =\ & -\frac{12}{\pi}(\cos \pi - \cos 0) \\
  =\ & -\frac{12}{\pi} \times (-2) \\
  =\ & \frac{24}{\pi}.
  \end{aligned}
  $$

  **Étape 2 : intégrale de $\theta$.** Par linéarité :

  $$
  \begin{aligned}
  \int_6^{18} \theta(t)\,\mathrm{d}t &= 15 \times 12 + 5 \times \frac{24}{\pi} \\
  &= 180 + \frac{120}{\pi}.
  \end{aligned}
  $$

  **Étape 3 : division par la longueur.** L’intervalle dure $18 - 6 = 12$ heures :

  $$
  \begin{aligned}
  \mu &= \frac{1}{12}\left(180 + \frac{120}{\pi}\right) \\
  &= 15 + \frac{10}{\pi} \approx 18{,}2.
  \end{aligned}
  $$

  **Conclusion.** La température moyenne entre $6$ h et $18$ h est d’environ $18{,}2$ °C.

  *Vérification :* la température varie entre $15$ °C (à $6$ h et $18$ h) et $20$ °C (à midi). La moyenne est bien entre les deux.

  **À retenir.** La valeur moyenne d’une fonction sur $\interff{a}{b}$ est son intégrale divisée par $b - a$. Ce n’est en général pas la moyenne des valeurs aux bornes. En physique, la valeur moyenne d’une vitesse est la vitesse moyenne.
---
