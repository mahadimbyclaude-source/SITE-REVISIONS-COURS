---
titre: Une équation qui se ramène à un trinôme
type: application
notion: 'Équation avec $\mathrm{e}^{2x}$'
difficulte: Moyen
ordre: 10

enonce: |
  On considère l’équation $(E)$ : $\mathrm{e}^{2x} - (\mathrm{e} + 1)\mathrm{e}^{x} + \mathrm{e} = 0$.

  1. On pose $X = \mathrm{e}^{x}$. Écrire l’équation vérifiée par $X$.
  2. Résoudre cette équation en $X$ (on remarquera que $\Delta = (\mathrm{e} - 1)^2$).
  3. En déduire les solutions de $(E)$.
  4. En déduire les solutions de l’inéquation $\mathrm{e}^{2x} - (\mathrm{e} + 1)\mathrm{e}^{x} + \mathrm{e} \leq 0$.

indices:
  - |
    Piste générale : $\mathrm{e}^{2x} = \left(\mathrm{e}^{x}\right)^2 = X^2$. On obtient un trinôme en $X$.
  - |
    Plus précis : $\Delta = (\mathrm{e} + 1)^2 - 4\mathrm{e} = (\mathrm{e} - 1)^2$, donc $\sqrt{\Delta} = \mathrm{e} - 1$. Les racines sont $X_1 = 1$ et $X_2 = \mathrm{e}$.
  - |
    Pour la dernière question, un trinôme de coefficient dominant positif est négatif entre ses racines.

correction: |
  > **1. Démarche.** On exprime $\mathrm{e}^{2x}$ en fonction de $X = \mathrm{e}^x$.

  Pour tout réel $x$, $\mathrm{e}^{2x} = \left(\mathrm{e}^x\right)^2 = X^2$. L’équation $(E)$ devient donc

  $$
  X^2 - (\mathrm{e} + 1)X + \mathrm{e} = 0.
  $$

  > **2. Démarche.** C’est une équation du second degré d’inconnue $X$. Ses coefficients contiennent $\mathrm{e}$, qui est un nombre comme un autre.

  **Étape 1 : discriminant.** Avec $a = 1$, $b = -(\mathrm{e} + 1)$ et $c = \mathrm{e}$ :

  $$
  \begin{aligned}
  \Delta &= \left[-(\mathrm{e} + 1)\right]^2 - 4 \times 1 \times \mathrm{e} \\
  &= \mathrm{e}^2 + 2\mathrm{e} + 1 - 4\mathrm{e} \\
  &= \mathrm{e}^2 - 2\mathrm{e} + 1 \\
  &= (\mathrm{e} - 1)^2.
  \end{aligned}
  $$

  Comme $\mathrm{e} > 1$, on a $\Delta > 0$ et $\sqrt{\Delta} = \mathrm{e} - 1$.

  **Étape 2 : solutions.**

  $$
  \begin{aligned}
  X_1 &= \frac{(\mathrm{e} + 1) - (\mathrm{e} - 1)}{2} = \frac{2}{2} = 1 \\
  X_2 &= \frac{(\mathrm{e} + 1) + (\mathrm{e} - 1)}{2} = \frac{2\mathrm{e}}{2} = \mathrm{e}
  \end{aligned}
  $$

  **Conclusion.** L’équation en $X$ a pour solutions $1$ et $\mathrm{e}$.

  > **3. Démarche.** On revient à $x$ : on résout $\mathrm{e}^x = 1$ et $\mathrm{e}^x = \mathrm{e}$. Ces deux équations ont une solution, car $1$ et $\mathrm{e}$ sont strictement positifs.

  - $\mathrm{e}^x = 1 \iff \mathrm{e}^x = \mathrm{e}^0 \iff x = 0$ ;
  - $\mathrm{e}^x = \mathrm{e} \iff \mathrm{e}^x = \mathrm{e}^1 \iff x = 1$.

  **Conclusion.** L’équation $(E)$ a deux solutions : $S = \{0\,;\,1\}$.

  > **4. Démarche.** On étudie d’abord le signe du trinôme en $X$, puis on traduit la condition sur $X$ en une condition sur $x$.

  **Étape 1 : condition sur $X$.** Le coefficient de $X^2$ est $1 > 0$ : le trinôme est négatif ou nul entre ses racines, donc pour $1 \leq X \leq \mathrm{e}$.

  **Étape 2 : retour à $x$.** L’exponentielle est strictement croissante, donc

  $$
  \begin{aligned}
  & 1 \leq \mathrm{e}^{x} \leq \mathrm{e} \\
  \iff\ & \mathrm{e}^{0} \leq \mathrm{e}^{x} \leq \mathrm{e}^{1} \\
  \iff\ & 0 \leq x \leq 1.
  \end{aligned}
  $$

  **Conclusion.** $S = \interff{0}{1}$.

  **À retenir.** Dès que l’on voit $\mathrm{e}^{2x}$ et $\mathrm{e}^x$ ensemble, on pose $X = \mathrm{e}^x$. Au retour, une valeur de $X$ négative ou nulle ne donne aucune solution, car $\mathrm{e}^x > 0$.
---
