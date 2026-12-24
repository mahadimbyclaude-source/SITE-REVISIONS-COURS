---
titre: Chute d’un parachutiste avant l’ouverture
type: controle
difficulte: Moyen
duree_estimee: 45
chapitres_mobilises:
  - primitives-equations-differentielles
  - limites-fonctions
  - logarithme
ordre: 1

enonce: |
  Un parachutiste saute d’un avion sans vitesse initiale. Avant l’ouverture du parachute, sa vitesse $v(t)$ (en m/s, $t$ en secondes) vérifie, en tenant compte des frottements de l’air :

  $$
  v'(t) = 9,8 - 0,2\,v(t), \qquad v(0) = 0.
  $$

  1. Résoudre l’équation différentielle $y' = -0,2y + 9,8$, puis montrer que $v(t) = 49\left(1 - \mathrm{e}^{-0,2t}\right)$.
  2. Étudier le sens de variation de $v$ et sa limite en $+\infty$. Interpréter (on donnera la valeur en km/h).
  3. Au bout de combien de temps la vitesse atteint-elle $95\,\%$ de sa valeur limite ?
  4. La distance parcourue $d(t)$ (en m) est la primitive de $v$ qui s’annule en $0$. Montrer que $d(t) = 49t + 245\,\mathrm{e}^{-0,2t} - 245$.
  5. Le parachute s’ouvre au bout de $10$ secondes. Quelle distance a-t-il parcourue ? Quelle est alors sa vitesse ?
  6. Montrer que $\lim\limits_{t \to +\infty} \big(d(t) - (49t - 245)\big) = 0$, et interpréter.

indices:
  - |
    Les solutions de $y' = ay + b$ sont $C\mathrm{e}^{ax} - \dfrac{b}{a}$ ; ici $a = -0,2$ et $b = 9,8$. Pour les variations, calcule $v'(t)$ à partir de l’expression trouvée.
  - |
    Question 3 : résous $v(t) \geq 0,95 \times 49$, ce qui revient à $\mathrm{e}^{-0,2t} \leq 0,05$. Question 4 : une primitive de $\mathrm{e}^{-0,2t}$ est $-5\,\mathrm{e}^{-0,2t}$.
  - |
    Question 6 : calcule la différence, il ne reste qu’un terme exponentiel.

correction: |
  > **1. Démarche.** On reconnaît une équation $y' = ay + b$. On calcule la solution constante $-\dfrac{b}{a}$, on écrit toutes les solutions, puis la condition initiale fixe la constante.

  **Étape 1 : toutes les solutions.** $a = -0{,}2$ et $b = 9{,}8$, donc la solution constante est $-\dfrac{b}{a} = \dfrac{9{,}8}{0{,}2} = 49$. Les solutions sont $t \mapsto C\mathrm{e}^{-0{,}2t} + 49$, avec $C \in \R$.

  **Étape 2 : condition initiale.** $v(0) = 0$ donne $C + 49 = 0$, donc $C = -49$.

  **Conclusion.**

  $$
  \begin{aligned}
  v(t) &= 49 - 49\,\mathrm{e}^{-0{,}2t} \\
  &= 49\left(1 - \mathrm{e}^{-0{,}2t}\right).
  \end{aligned}
  $$

  > **2. Démarche.** On dérive l’expression obtenue pour les variations. La limite découle de celle de $\mathrm{e}^{-0{,}2t}$.

  **Étape 1 : variations.** La dérivée de $\mathrm{e}^{-0{,}2t}$ est $-0{,}2\,\mathrm{e}^{-0{,}2t}$ :

  $$
  \begin{aligned}
  v'(t) &= -49 \times (-0{,}2)\,\mathrm{e}^{-0{,}2t} \\
  &= 9{,}8\,\mathrm{e}^{-0{,}2t} > 0.
  \end{aligned}
  $$

  La vitesse est strictement croissante sur $\interfo{0}{+\infty}$.

  **Étape 2 : limite.** $\mathrm{e}^{-0{,}2t}$ tend vers $0$, donc $v(t)$ tend vers $49 \times (1 - 0) = 49$.

  **Étape 3 : conversion.** $49 \times 3{,}6 = 176{,}4$ km/h.

  **Conclusion.** La vitesse augmente et se rapproche d’une vitesse limite de $49$ m/s, soit environ $176$ km/h, sans jamais la dépasser.

  > **3. Démarche.** On traduit « $95\,\%$ de la vitesse limite » par une inéquation, on isole l’exponentielle, puis on applique $\ln$.

  **Étape 1 : inéquation.** On cherche $t$ tel que $v(t) \geq 0{,}95 \times 49$ :

  $$
  \begin{aligned}
  & 49\left(1 - \mathrm{e}^{-0{,}2t}\right) \geq 0{,}95 \times 49 \\
  \iff\ & 1 - \mathrm{e}^{-0{,}2t} \geq 0{,}95 \\
  \iff\ & \mathrm{e}^{-0{,}2t} \leq 0{,}05 \\
  \iff\ & -0{,}2t \leq \ln 0{,}05 \\
  \iff\ & t \geq -\frac{\ln 0{,}05}{0{,}2}.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $-0{,}2 < 0$ : le sens change.

  **Étape 2 : simplification.** $-\ln 0{,}05 = \ln 20$ et $\dfrac{1}{0{,}2} = 5$, donc $t \geq 5\ln 20 \approx 15{,}0$.

  **Conclusion.** La vitesse atteint $95\,\%$ de sa valeur limite au bout d’environ $15$ secondes.

  > **4. Démarche.** On cherche toutes les primitives de $v$, puis celle qui s’annule en $0$.

  **Étape 1 : toutes les primitives de $v$.** On écrit $v(t) = 49 - 49\,\mathrm{e}^{-0{,}2t}$. Une primitive de $\mathrm{e}^{-0{,}2t}$ est $\dfrac{\mathrm{e}^{-0{,}2t}}{-0{,}2} = -5\,\mathrm{e}^{-0{,}2t}$ :

  $$
  \begin{aligned}
  d(t) &= 49t - 49 \times \left(-5\,\mathrm{e}^{-0{,}2t}\right) + C \\
  &= 49t + 245\,\mathrm{e}^{-0{,}2t} + C.
  \end{aligned}
  $$

  **Étape 2 : calcul de $C$.** $d(0) = 0$ donne $245 + C = 0$, donc $C = -245$.

  **Conclusion.** $d(t) = 49t + 245\,\mathrm{e}^{-0{,}2t} - 245$.

  > **5. Démarche.** On évalue $d$ et $v$ en $t = 10$.

  **Étape 1 : distance.**

  $$
  \begin{aligned}
  d(10) &= 49 \times 10 + 245\,\mathrm{e}^{-2} - 245 \\
  &= 245 + 245\,\mathrm{e}^{-2} \\
  &\approx 278.
  \end{aligned}
  $$

  **Étape 2 : vitesse.** $v(10) = 49\left(1 - \mathrm{e}^{-2}\right) \approx 42{,}4$.

  **Conclusion.** À l’ouverture, le parachutiste a parcouru environ $278$ m, et sa vitesse est d’environ $42{,}4$ m/s (soit à peu près $153$ km/h).

  > **6. Démarche.** On calcule la différence entre $d(t)$ et la fonction affine proposée : il ne reste qu’une exponentielle qui tend vers $0$.

  **Étape 1 : différence.** On développe et on simplifie :

  $$
  d(t) - (49t - 245) = 245\,\mathrm{e}^{-0{,}2t}.
  $$

  **Étape 2 : limite.** $\mathrm{e}^{-0{,}2t}$ tend vers $0$ en $+\infty$, donc cette différence aussi.

  **Conclusion.** La droite d’équation $y = 49t - 245$ est asymptote à la courbe de $d$ en $+\infty$. Au bout d’un certain temps, le parachutiste tombe pratiquement à la vitesse constante de $49$ m/s, avec un « retard » de $245$ m sur un objet qui aurait eu cette vitesse dès le départ.

  **À retenir.** Une équation $y' = ay + b$ avec $a < 0$ modélise une grandeur qui tend vers un équilibre $-\dfrac{b}{a}$ (ici la vitesse limite). La position s’obtient ensuite comme primitive de la vitesse, la position initiale fixant la constante.
---
