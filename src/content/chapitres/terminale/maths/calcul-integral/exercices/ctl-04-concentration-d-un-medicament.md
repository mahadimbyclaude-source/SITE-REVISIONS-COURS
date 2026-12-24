---
titre: Concentration d’un médicament dans le sang
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - calcul-integral
  - continuite
  - derivation-convexite
ordre: 4

enonce: |
  On injecte un médicament à un patient. La concentration du médicament dans le sang (en mg·L⁻¹), $t$ heures après l’injection, est modélisée par

  $$
  c(t) = 4t\,\mathrm{e}^{-0,5t}, \qquad t \in \interff{0}{12}.
  $$

  **Partie A. Évolution de la concentration**

  1. Montrer que $c'(t) = (4 - 2t)\,\mathrm{e}^{-0,5t}$. Dresser le tableau de variations de $c$ sur $\interff{0}{12}$ (valeurs exactes, puis approchées à $0,01$ près).
  2. Le médicament est efficace lorsque sa concentration est supérieure ou égale à $1$ mg·L⁻¹. Montrer que l’équation $c(t) = 1$ admet exactement deux solutions $\alpha$ et $\beta$ sur $\interff{0}{12}$, avec $\alpha < \beta$. Donner une valeur approchée de chacune à $0,01$ près.
  3. Pendant combien de temps le médicament est-il efficace ? Donner la réponse en heures et minutes, à la minute près.

  **Partie B. Exposition au médicament**

  En pharmacologie, l’exposition de l’organisme au médicament entre $0$ et $T$ heures est mesurée par l’**aire sous la courbe** : $\mathrm{ASC}(T) = \displaystyle\int_0^T c(t)\,\mathrm{d}t$ (en mg·h·L⁻¹).

  4. À l’aide d’une intégration par parties, montrer que, pour tout $T \in \interff{0}{12}$,
     $$
     \mathrm{ASC}(T) = 16 - (8T + 16)\,\mathrm{e}^{-0,5T}.
     $$
  5. Calculer $\mathrm{ASC}(12)$, à $0,01$ près.
  6. En déduire la concentration moyenne du médicament sur les $12$ heures qui suivent l’injection, à $0,01$ près.
  7. On prolonge le modèle au-delà de $12$ heures. Déterminer $\lim\limits_{T \to +\infty} \mathrm{ASC}(T)$, et comparer avec $\mathrm{ASC}(12)$.

indices:
  - |
    Question 1 : dérive le produit $4t \times \mathrm{e}^{-0,5t}$ ; une primitive de $\mathrm{e}^{-0,5t}$ est $-2\mathrm{e}^{-0,5t}$. Question 2 : applique le corollaire du théorème des valeurs intermédiaires sur chacun des intervalles où $c$ est strictement monotone.
  - |
    Question 4 : $u(t) = 4t$, $v'(t) = \mathrm{e}^{-0,5t}$, donc $v(t) = -2\mathrm{e}^{-0,5t}$. Question 7 : $T\mathrm{e}^{-0,5T} = \dfrac{T}{\mathrm{e}^{0,5T}}$ tend vers $0$ par croissances comparées.

correction: |
  > **1. Démarche.** On dérive le produit $u \times v$ avec $u(t) = 4t$ et $v(t) = \mathrm{e}^{-0{,}5t}$ (dont la dérivée est $-0{,}5\,\mathrm{e}^{-0{,}5t}$), puis on étudie le signe : l’exponentielle est strictement positive, le signe est celui de $4 - 2t$.

  **Étape 1 : dérivée.** $u'(t) = 4$ et $v'(t) = -0{,}5\,\mathrm{e}^{-0{,}5t}$, donc :

  $$
  \begin{aligned}
  c'(t) &= 4\,\mathrm{e}^{-0{,}5t} + 4t \times \left(-0{,}5\,\mathrm{e}^{-0{,}5t}\right) \\
  &= 4\,\mathrm{e}^{-0{,}5t} - 2t\,\mathrm{e}^{-0{,}5t} \\
  &= (4 - 2t)\,\mathrm{e}^{-0{,}5t}.
  \end{aligned}
  $$

  **Étape 2 : signe.** L’exponentielle est strictement positive, et $4 - 2t \geq 0 \iff t \leq 2$.

  **Étape 3 : valeurs.**

  $$
  \begin{aligned}
  c(0) &= 0 \\
  c(2) &= 8\,\mathrm{e}^{-1} \approx 2{,}94 \\
  c(12) &= 48\,\mathrm{e}^{-6} \approx 0{,}12
  \end{aligned}
  $$

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  t & 0 & & 2 & & 12 \\
  \hline
  c'(t) & & + & 0 & - & \\
  \hline
   & & & 8\mathrm{e}^{-1} & & \\
  c & & \nearrow & & \searrow & \\
   & 0 & & & & 48\mathrm{e}^{-6} \\
  \hline
  \end{array}
  $$

  > **2. Démarche.** Sur chaque intervalle où $c$ est continue et strictement monotone, la valeur $1$ est atteinte une seule fois si elle est comprise entre les valeurs aux bornes (corollaire du théorème des valeurs intermédiaires).

  **Étape 1 : sur $\interff{0}{2}$.** $c$ est continue et strictement croissante, de $c(0) = 0$ à $c(2) \approx 2{,}94$. Comme $0 < 1 < 2{,}94$, l’équation $c(t) = 1$ a une unique solution $\alpha$ dans cet intervalle.

  **Étape 2 : sur $\interff{2}{12}$.** $c$ est continue et strictement décroissante, de $c(2) \approx 2{,}94$ à $c(12) \approx 0{,}12$. Comme $0{,}12 < 1 < 2{,}94$, l’équation a une unique solution $\beta$ dans cet intervalle.

  **Étape 3 : valeurs approchées.** Par balayage à la calculatrice :

  | $t$ | $0{,}28$ | $0{,}29$ | $6{,}52$ | $6{,}53$ |
  | --- | --- | --- | --- | --- |
  | $c(t)$ | $0{,}974$ | $1{,}003$ | $1{,}001$ | $0{,}998$ |

  Donc $0{,}28 < \alpha < 0{,}29$ et $6{,}52 < \beta < 6{,}53$. En affinant, $\alpha \approx 0{,}2888$ et $\beta \approx 6{,}5234$.

  **Conclusion.** L’équation a exactement deux solutions : $\alpha \approx 0{,}29$ et $\beta \approx 6{,}52$.

  > **3. Démarche.** D’après les variations, $c(t) \geq 1$ exactement sur $\interff{\alpha}{\beta}$ : la durée d’efficacité est $\beta - \alpha$. On garde des valeurs précises pour ne pas cumuler les arrondis.

  **Étape 1 : durée en heures.** $\beta - \alpha \approx 6{,}5234 - 0{,}2888 \approx 6{,}235$ h.

  **Étape 2 : conversion.** La partie entière donne $6$ h. Le reste donne $0{,}235 \times 60 \approx 14$ min.

  **Conclusion.** Le médicament est efficace pendant environ $6$ h $14$ min.

  > **4. Démarche.** On intègre un produit « polynôme × exponentielle » : on dérive $4t$ et on intègre l’exponentielle.

  **Étape 1 : choix des fonctions.**

  | $u(t) = 4t$ | $u'(t) = 4$ |
  | --- | --- |
  | $v'(t) = \mathrm{e}^{-0{,}5t}$ | $v(t) = -2\,\mathrm{e}^{-0{,}5t}$ |

  On vérifie $v$ : la dérivée de $-2\,\mathrm{e}^{-0{,}5t}$ est $-2 \times (-0{,}5)\,\mathrm{e}^{-0{,}5t} = \mathrm{e}^{-0{,}5t}$.

  **Étape 2 : formule.**

  $$
  \begin{aligned}
  \mathrm{ASC}(T) &= \Big[-8t\,\mathrm{e}^{-0{,}5t}\Big]_0^T + \int_0^T 8\,\mathrm{e}^{-0{,}5t}\,\mathrm{d}t \\
  &= -8T\,\mathrm{e}^{-0{,}5T} + \Big[-16\,\mathrm{e}^{-0{,}5t}\Big]_0^T \\
  &= -8T\,\mathrm{e}^{-0{,}5T} - 16\,\mathrm{e}^{-0{,}5T} + 16.
  \end{aligned}
  $$

  **Conclusion.** En factorisant par $-\mathrm{e}^{-0{,}5T}$ : $\mathrm{ASC}(T) = 16 - (8T + 16)\,\mathrm{e}^{-0{,}5T}$.

  > **5. Démarche.** On remplace $T$ par $12$.

  $$
  \begin{aligned}
  \mathrm{ASC}(12) &= 16 - (8 \times 12 + 16)\,\mathrm{e}^{-0{,}5 \times 12} \\
  &= 16 - 112\,\mathrm{e}^{-6} \\
  &\approx 15{,}72.
  \end{aligned}
  $$

  **Conclusion.** L’exposition sur $12$ heures est d’environ $15{,}72$ mg·h·L⁻¹.

  > **6. Démarche.** La concentration moyenne est la valeur moyenne de $c$ sur $\interff{0}{12}$ : l’intégrale divisée par $12$.

  $$
  \begin{aligned}
  \mu &= \frac{1}{12 - 0}\int_0^{12} c(t)\,\mathrm{d}t \\
  &= \frac{\mathrm{ASC}(12)}{12} \approx 1{,}31.
  \end{aligned}
  $$

  **Conclusion.** La concentration moyenne sur $12$ heures est d’environ $1{,}31$ mg·L⁻¹.

  > **7. Démarche.** On développe $(8T + 16)\mathrm{e}^{-0{,}5T}$ et on utilise les croissances comparées.

  **Étape 1 : limite de chaque terme.**

  - On pose $X = 0{,}5T$, qui tend vers $+\infty$. Alors $8T\,\mathrm{e}^{-0{,}5T} = 16 \times \dfrac{X}{\mathrm{e}^X}$ tend vers $0$, par croissances comparées.
  - $16\,\mathrm{e}^{-0{,}5T}$ tend vers $0$.

  Donc $\lim\limits_{T \to +\infty} \mathrm{ASC}(T) = 16$.

  **Étape 2 : comparaison.** $\dfrac{\mathrm{ASC}(12)}{16} \approx \dfrac{15{,}72}{16} \approx 0{,}98$.

  **Conclusion.** L’exposition totale est de $16$ mg·h·L⁻¹, et environ $98$ % de cette exposition a lieu pendant les $12$ premières heures.

  **À retenir.** Une aire sous une courbe a souvent un sens concret (exposition à un médicament, distance parcourue, énergie…). On la calcule avec une primitive, ici obtenue par intégration par parties, et la valeur moyenne s’en déduit en divisant par la durée.
---
