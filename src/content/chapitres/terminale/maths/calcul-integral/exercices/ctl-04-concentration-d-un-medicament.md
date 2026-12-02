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
  > **1. Démarche.** On dérive le produit $u \times v$ avec $u(t) = 4t$ et $v(t) = \mathrm{e}^{-0,5t}$ (dont la dérivée est $-0,5\,\mathrm{e}^{-0,5t}$), puis on étudie le signe : l’exponentielle est strictement positive, le signe est celui de $4 - 2t$.

  $c'(t) = 4\,\mathrm{e}^{-0,5t} + 4t \times \left(-0,5\,\mathrm{e}^{-0,5t}\right) = (4 - 2t)\,\mathrm{e}^{-0,5t}$. Donc $c' \geq 0$ sur $\interff{0}{2}$ et $c' \leq 0$ sur $\interff{2}{12}$.

  $c(2) = 8\mathrm{e}^{-1} \approx 2,94$ et $c(12) = 48\mathrm{e}^{-6} \approx 0,12$.

  | $t$ | $0$ | | $2$ | | $12$ |
  | --- | --- | --- | --- | --- | --- |
  | $c'(t)$ | | $+$ | $0$ | $-$ | |
  | $c$ | $0$ | $\nearrow$ | $8\mathrm{e}^{-1}$ | $\searrow$ | $48\mathrm{e}^{-6}$ |

  > **2. Démarche.** Sur chaque intervalle où $c$ est continue et strictement monotone, la valeur $1$ est atteinte une seule fois si elle est comprise entre les valeurs aux bornes (corollaire du théorème des valeurs intermédiaires).

  - Sur $\interff{0}{2}$, $c$ est continue et strictement croissante, de $c(0) = 0$ à $c(2) \approx 2,94$. Comme $1 \in \interff{0}{c(2)}$, l’équation $c(t) = 1$ a une unique solution $\alpha$ dans cet intervalle.
  - Sur $\interff{2}{12}$, $c$ est continue et strictement décroissante, de $c(2) \approx 2,94$ à $c(12) \approx 0,12$. Comme $1$ est entre ces deux valeurs, l’équation a une unique solution $\beta$ dans cet intervalle.

  Il y a donc exactement deux solutions. Par balayage à la calculatrice : $c(0,28) \approx 0,974 < 1 < c(0,29) \approx 1,003$, donc $0,28 < \alpha < 0,29$ ; et $c(6,52) \approx 1,001 > 1 > c(6,53) \approx 0,998$, donc $6,52 < \beta < 6,53$. En affinant, $\alpha \approx 0,2888$ et $\beta \approx 6,5234$, donc $\alpha \approx 0,29$ et $\beta \approx 6,52$ à $0,01$ près.

  > **3. Démarche.** D’après les variations, $c(t) \geq 1$ exactement sur $\interff{\alpha}{\beta}$ : la durée d’efficacité est $\beta - \alpha$. On garde des valeurs précises pour ne pas cumuler les arrondis.

  $\beta - \alpha \approx 6,5234 - 0,2888 \approx 6,235$ h. Or $0,235$ h $\approx 0,235 \times 60 \approx 14$ min : le médicament est efficace pendant environ $6$ h $14$ min.

  > **4. Démarche.** On intègre un produit « polynôme × exponentielle » : on dérive $4t$ et on intègre l’exponentielle.

  $u(t) = 4t$, $u'(t) = 4$, $v'(t) = \mathrm{e}^{-0,5t}$, $v(t) = -2\mathrm{e}^{-0,5t}$ :

  $$
  \mathrm{ASC}(T) = \Big[-8t\,\mathrm{e}^{-0,5t}\Big]_0^T + \int_0^T 8\,\mathrm{e}^{-0,5t}\,\mathrm{d}t = -8T\mathrm{e}^{-0,5T} + \Big[-16\,\mathrm{e}^{-0,5t}\Big]_0^T
  $$

  $$
  = -8T\mathrm{e}^{-0,5T} - 16\,\mathrm{e}^{-0,5T} + 16 = 16 - (8T + 16)\,\mathrm{e}^{-0,5T}.
  $$

  > **5. Démarche.** On remplace $T$ par $12$.

  $\mathrm{ASC}(12) = 16 - 112\,\mathrm{e}^{-6} \approx 15,72$ mg·h·L⁻¹.

  > **6. Démarche.** La concentration moyenne est la valeur moyenne de $c$ sur $\interff{0}{12}$ : l’intégrale divisée par $12$.

  $$
  \mu = \frac{1}{12}\int_0^{12} c(t)\,\mathrm{d}t = \frac{\mathrm{ASC}(12)}{12} \approx 1,31\ \text{mg·L}^{-1}.
  $$

  > **7. Démarche.** On développe $(8T + 16)\mathrm{e}^{-0,5T}$ et on utilise les croissances comparées.

  $8T\,\mathrm{e}^{-0,5T} = 8 \times \dfrac{T}{\mathrm{e}^{0,5T}} \to 0$ par croissances comparées, et $16\,\mathrm{e}^{-0,5T} \to 0$. Donc $\lim\limits_{T \to +\infty} \mathrm{ASC}(T) = 16$.

  $\mathrm{ASC}(12) \approx 15,72$ représente environ $98$ % de cette exposition totale : presque tout l’effet du médicament a lieu dans les $12$ premières heures.

  **À retenir.** Une aire sous une courbe a souvent un sens concret (exposition à un médicament, distance parcourue, énergie…). On la calcule avec une primitive, ici obtenue par intégration par parties, et la valeur moyenne s’en déduit en divisant par la durée.
---
