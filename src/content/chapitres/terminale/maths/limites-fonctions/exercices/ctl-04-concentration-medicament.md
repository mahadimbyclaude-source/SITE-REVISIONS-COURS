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
  > **1. Démarche.** On remplace $t$ par $0$, puis on traduit le résultat dans la situation.

  $C(0) = 20 \times 0 \times \mathrm{e}^0 = 0$.

  **Conclusion.** Au moment de l’injection, la concentration est nulle : le médicament n’est pas encore passé dans le sang.

  > **2. Démarche.** En $+\infty$, forme « $\infty \times 0$ ». On fait apparaître $X\,\mathrm{e}^{-X}$ avec $X = 0{,}5t$, dont la limite est connue par croissances comparées.

  **Étape 1 : réécriture.** $40 \times 0{,}5t = 20t$, donc $C(t) = 40 \times (0{,}5t)\,\mathrm{e}^{-0{,}5t}$.

  **Étape 2 : limite.** On pose $X = 0{,}5t$. Quand $t$ tend vers $+\infty$, $X$ aussi, et $X\,\mathrm{e}^{-X} = \dfrac{X}{\mathrm{e}^X}$ tend vers $0$ par croissances comparées.

  **Conclusion.** $\lim\limits_{t \to +\infty} C(t) = 40 \times 0 = 0$. À long terme, le médicament est éliminé. Graphiquement, l’axe des abscisses est asymptote horizontale à la courbe.

  > **3. Démarche.** On dérive un produit. La dérivée de $\mathrm{e}^{-0{,}5t}$ est $-0{,}5\,\mathrm{e}^{-0{,}5t}$. On factorise ensuite par l’exponentielle.

  **Étape 1 : fonctions et dérivées.**

  $$
  \begin{aligned}
  u(t) &= 20t, & u'(t) &= 20 \\
  v(t) &= \mathrm{e}^{-0{,}5t}, & v'(t) &= -0{,}5\,\mathrm{e}^{-0{,}5t}
  \end{aligned}
  $$

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  C'(t) &= 20\,\mathrm{e}^{-0{,}5t} + 20t \times \left(-0{,}5\,\mathrm{e}^{-0{,}5t}\right) \\
  &= (20 - 10t)\,\mathrm{e}^{-0{,}5t} \\
  &= 10(2 - t)\,\mathrm{e}^{-0{,}5t}.
  \end{aligned}
  $$

  > **4. Démarche.** L’exponentielle est toujours positive : le signe de $C'(t)$ est celui de $2 - t$.

  **Étape 1 : signe.** $C'(t) > 0$ si $t < 2$, $C'(2) = 0$, et $C'(t) < 0$ si $t > 2$.

  **Étape 2 : maximum.** $C(2) = 20 \times 2 \times \mathrm{e}^{-0{,}5 \times 2} = 40\,\mathrm{e}^{-1} = \dfrac{40}{\mathrm{e}} \approx 14{,}7$.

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

  **Conclusion.** La concentration est maximale $2$ heures après l’injection. Elle vaut alors environ $14{,}7\,\text{mg/L}$.

  > **5. Démarche.** On traduit la condition de la boucle, puis on utilise les variations de $C$ pour interpréter l’arrêt.

  **Étape 1 : ce que fait le programme.** Il part de $t = 2$ et avance de $0{,}01$ heure tant que $C(t) \geq 5$. Il affiche donc le premier instant (au centième) après le pic où la concentration passe sous $5\,\text{mg/L}$.

  **Étape 2 : pourquoi partir de $2$ ?** Juste après l’injection, la concentration est encore inférieure à $5$ : en partant de $t = 0$, la boucle s’arrêterait tout de suite. À partir de $t = 2$, $C$ est décroissante : une fois passée sous $5$, elle y reste.

  **Étape 3 : résultat.** $C(6{,}52) \approx 5{,}006 \geq 5$ et $C(6{,}53) \approx 4{,}989 < 5$. De plus, $0{,}52 \times 60 \approx 31$ minutes.

  **Conclusion.** Le médicament cesse d’être efficace environ $6$ h $31$ min après l’injection : il faut prévoir une nouvelle dose avant ce moment.

  **À retenir.** Les croissances comparées expliquent la forme de la courbe : la concentration monte tant que $t$ est petit, puis l’exponentielle décroissante l’emporte.
---
