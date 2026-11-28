---
titre: Concentration d’un médicament dans le sang
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - limites-fonctions
  - Fonction exponentielle (Première)
  - Dérivation (Première)
ordre: 4

enonce: |
  On injecte un médicament à un patient. La concentration du médicament dans le sang, en milligrammes par litre ($\text{mg/L}$), est modélisée en fonction du temps $t$ (en heures) par :

  $$
  C(t) = 20t\,\mathrm{e}^{-0,5t}, \qquad t \in \interfo{0}{+\infty}.
  $$

  1. Calculer $C(0)$ et interpréter.
  2. Montrer que, pour tout $t \geq 0$, $C(t) = 40 \times (0,5t)\,\mathrm{e}^{-0,5t}$. En déduire la limite de $C$ en $+\infty$, et interpréter.
  3. Montrer que, pour tout $t \geq 0$, $C'(t) = 10(2 - t)\,\mathrm{e}^{-0,5t}$.
  4. Dresser le tableau de variations de $C$. Quelle est la concentration maximale, et à quel instant est-elle atteinte ? Donner une valeur arrondie au dixième.
  5. Le médicament est efficace tant que la concentration est supérieure ou égale à $5\,\text{mg/L}$. On considère le programme suivant.

  ```python
  from math import exp
  t = 2
  while 20 * t * exp(-0.5 * t) >= 5:
      t = t + 0.01
  print(round(t, 2))
  ```

  Ce programme affiche $6,53$. Expliquer ce qu’il calcule et pourquoi il part de $t = 2$. Que peut-on en conclure pour le patient ?

indices:
  - |
    Question 2 : pose $X = 0,5t$ ; quand $t$ tend vers $+\infty$, $X$ aussi, et $\lim\limits_{X \to +\infty} X\,\mathrm{e}^{-X} = 0$ par croissances comparées.
  - |
    Question 3 : dérive le produit $u \times v$ avec $u(t) = 20t$ et $v(t) = \mathrm{e}^{-0,5t}$, sachant que la dérivée de $\mathrm{e}^{at}$ est $a\,\mathrm{e}^{at}$.
  - |
    Question 5 : sur $\interfo{2}{+\infty}$, la fonction $C$ est décroissante. Une fois passée sous $5$, la concentration y reste.

correction: |
  **1.** $C(0) = 0$ : au moment de l’injection, le médicament n’est pas encore passé dans le sang.

  **2.** Pour tout $t \geq 0$, $40 \times 0,5t = 20t$, donc $C(t) = 40 \times (0,5t)\,\mathrm{e}^{-0,5t}$.

  On pose $X = 0,5t$. Quand $t$ tend vers $+\infty$, $X$ tend vers $+\infty$, et par croissances comparées $\lim\limits_{X \to +\infty} X\,\mathrm{e}^{-X} = 0$. Donc $\lim\limits_{t \to +\infty} C(t) = 40 \times 0 = 0$.

  À long terme, le médicament est éliminé : sa concentration se rapproche de $0$. L’axe des abscisses est asymptote horizontale à la courbe.

  **3.** $C$ est dérivable sur $\interfo{0}{+\infty}$ comme produit de fonctions dérivables. Avec $u(t) = 20t$, $u'(t) = 20$, $v(t) = \mathrm{e}^{-0,5t}$ et $v'(t) = -0,5\,\mathrm{e}^{-0,5t}$ :

  $$
  C'(t) = 20\,\mathrm{e}^{-0,5t} + 20t \times \left(-0,5\,\mathrm{e}^{-0,5t}\right) = (20 - 10t)\,\mathrm{e}^{-0,5t} = 10(2 - t)\,\mathrm{e}^{-0,5t}.
  $$

  **4.** Comme $\mathrm{e}^{-0,5t} > 0$, $C'(t)$ a le signe de $2 - t$ : positif sur $\interfo{0}{2}$, nul en $2$, négatif sur $\interoo{2}{+\infty}$. De plus $C(2) = 40\,\mathrm{e}^{-1} = \dfrac{40}{\mathrm{e}} \approx 14,7$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  t & 0 & & 2 & & +\infty \\
  \hline
  C'(t) & & + & 0 & - & \\
  \hline
   & & & \frac{40}{\mathrm{e}} & & \\
  C & & \nearrow & & \searrow & \\
   & 0 & & & & 0 \\
  \hline
  \end{array}
  $$

  La concentration est maximale $2$ heures après l’injection, et vaut alors $\dfrac{40}{\mathrm{e}} \approx 14,7\,\text{mg/L}$.

  **5.** Le programme part de $t = 2$, où $C(2) \approx 14,7 \geq 5$, et avance par pas de $0,01$ heure tant que $C(t) \geq 5$. Il affiche le premier instant (au centième près) après le pic où la concentration passe sous $5\,\text{mg/L}$.

  On part de $t = 2$ car, avant le pic, la concentration est aussi inférieure à $5$ pendant un court moment (juste après l’injection) : en partant de $0$, la boucle s’arrêterait tout de suite. Sur $\interfo{2}{+\infty}$, $C$ est décroissante, donc une fois sous $5$, la concentration y reste.

  On a $C(6,52) \approx 5,006 \geq 5$ et $C(6,53) \approx 4,989 < 5$. Le médicament cesse d’être efficace entre $6,52$ et $6,53$ heures après l’injection, soit environ $6$ h $31$ min.
---
