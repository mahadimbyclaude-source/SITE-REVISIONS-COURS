---
titre: Formule de Moivre et angle triple
type: application
notion: Formules de Moivre et d’Euler
difficulte: Moyen
ordre: 4

enonce: |
  1. À l’aide de la formule de Moivre et de la formule du binôme, développer $(\cos\theta + \mathrm{i}\sin\theta)^3$.
  2. En déduire que, pour tout réel $\theta$ :

     $$
     \cos(3\theta) = 4\cos^3\theta - 3\cos\theta
     \qquad\text{et}\qquad
     \sin(3\theta) = 3\sin\theta - 4\sin^3\theta.
     $$

  3. Montrer que $c = \cos\dfrac{\pi}{9}$ est solution de l’équation $8x^3 - 6x - 1 = 0$.

indices:
  - |
    $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, avec $b = \mathrm{i}\sin\theta$ ; puis $\mathrm{i}^2 = -1$ et $\mathrm{i}^3 = -\mathrm{i}$.
  - |
    Identifie les parties réelles et imaginaires avec $\cos(3\theta) + \mathrm{i}\sin(3\theta)$, puis remplace $\sin^2\theta$ par $1 - \cos^2\theta$ (ou $\cos^2\theta$ par $1 - \sin^2\theta$). Pour la question 3, $\cos\left(3 \times \dfrac{\pi}{9}\right) = \cos\dfrac{\pi}{3}$.

correction: |
  > **1. Démarche.** On développe le cube avec la formule du binôme, en écrivant $c = \cos\theta$ et $s = \sin\theta$ pour alléger.

  **Étape 1 : puissances de $\mathrm{i}s$.** $(\mathrm{i}s)^2 = -s^2$ et $(\mathrm{i}s)^3 = \mathrm{i}^3s^3 = -\mathrm{i}s^3$.

  **Étape 2 : formule du binôme.**

  $$
  \begin{aligned}
  (c + \mathrm{i}s)^3 &= c^3 + 3c^2(\mathrm{i}s) + 3c(\mathrm{i}s)^2 + (\mathrm{i}s)^3 \\
  &= c^3 + 3\mathrm{i}c^2s - 3cs^2 - \mathrm{i}s^3 \\
  &= \left(c^3 - 3cs^2\right) + \mathrm{i}\left(3c^2s - s^3\right).
  \end{aligned}
  $$

  > **2. Démarche.** D’après la formule de Moivre, ce cube vaut $\cos(3\theta) + \mathrm{i}\sin(3\theta)$. On identifie les parties réelles et imaginaires (ce sont des réels), puis on n’exprime qu’avec $\cos\theta$ ou qu’avec $\sin\theta$ grâce à $c^2 + s^2 = 1$.

  **Étape 1 : formule de Moivre.** $(c + \mathrm{i}s)^3 = \cos(3\theta) + \mathrm{i}\sin(3\theta)$. On compare avec la question 1.

  **Étape 2 : parties réelles.** On remplace $s^2$ par $1 - c^2$ :

  $$
  \begin{aligned}
  \cos(3\theta) &= c^3 - 3cs^2 \\
  &= c^3 - 3c\left(1 - c^2\right) \\
  &= 4c^3 - 3c.
  \end{aligned}
  $$

  **Étape 3 : parties imaginaires.** On remplace $c^2$ par $1 - s^2$ :

  $$
  \begin{aligned}
  \sin(3\theta) &= 3c^2s - s^3 \\
  &= 3\left(1 - s^2\right)s - s^3 \\
  &= 3s - 4s^3.
  \end{aligned}
  $$

  **Conclusion.** Pour tout réel $\theta$, $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ et $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.

  > **3. Démarche.** On applique la formule de l’angle triple avec $\theta = \dfrac{\pi}{9}$, pour lequel $3\theta = \dfrac{\pi}{3}$ a un cosinus connu.

  **Étape 1 : choix de $\theta$.** Avec $\theta = \dfrac{\pi}{9}$, $3\theta = \dfrac{\pi}{3}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.

  **Étape 2 : formule de l’angle triple.**

  $$
  \begin{aligned}
  & \frac{1}{2} = 4c^3 - 3c \\
  \iff\ & 1 = 8c^3 - 6c \\
  \iff\ & 8c^3 - 6c - 1 = 0.
  \end{aligned}
  $$

  **Conclusion.** $c = \cos\dfrac{\pi}{9}$ est solution de l’équation $8x^3 - 6x - 1 = 0$.

  **À retenir.** La formule de Moivre, développée avec le binôme, donne $\cos(n\theta)$ et $\sin(n\theta)$ en fonction de $\cos\theta$ et $\sin\theta$. On identifie parties réelles et imaginaires, puis on utilise $\cos^2\theta + \sin^2\theta = 1$.
---
