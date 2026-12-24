---
titre: Linéarisation et calcul d’intégrales
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - Calcul intégral (spé maths)
ordre: 3

enonce: |
  **Partie A. Formule de Moivre.**

  1. À l’aide de la formule de Moivre, exprimer $\cos(4\theta)$ en fonction de $\cos\theta$ et $\sin\theta$, puis montrer que $\cos(4\theta) = 8\cos^4\theta - 8\cos^2\theta + 1$.

  **Partie B. Linéarisations.**

  2. À l’aide des formules d’Euler, montrer que, pour tout réel $x$,

     $$
     \cos^4 x = \frac{1}{8}\cos(4x) + \frac{1}{2}\cos(2x) + \frac{3}{8}.
     $$

  3. Retrouver ce résultat à partir de la question 1 et de $\cos^2 x = \dfrac{1 + \cos(2x)}{2}$.
  4. Montrer que $\sin^2 x\cos^2 x = \dfrac{1 - \cos(4x)}{8}$.

  **Partie C. Intégrales.**

  5. Calculer $I = \displaystyle\int_0^{\frac{\pi}{2}} \cos^4 x\,\mathrm{d}x$.
  6. Calculer $J = \displaystyle\int_0^{\frac{\pi}{2}} \sin^2 x\cos^2 x\,\mathrm{d}x$.

indices:
  - |
    Développe $(\cos\theta + \mathrm{i}\sin\theta)^4$ avec les coefficients $1$, $4$, $6$, $4$, $1$ et garde la partie réelle. Remplace ensuite $\sin^2\theta$ par $1 - \cos^2\theta$.
  - |
    Pour la question 2, $\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^4 = \mathrm{e}^{4\mathrm{i}x} + 4\mathrm{e}^{2\mathrm{i}x} + 6 + 4\mathrm{e}^{-2\mathrm{i}x} + \mathrm{e}^{-4\mathrm{i}x}$. Pour la question 4, $\sin x\cos x = \dfrac{1}{2}\sin(2x)$.
  - |
    Une primitive de $\cos(kx)$ est $\dfrac{\sin(kx)}{k}$, et $\sin(k\pi)$ et $\sin\left(k\dfrac{\pi}{2}\right)$ sont faciles à calculer pour $k$ pair.

correction: |
  **Partie A.**

  > **1. Démarche.** On développe la puissance quatrième par le binôme, on identifie la partie réelle avec $\cos(4\theta)$, puis on n’utilise plus que $\cos\theta$.

  **Étape 1 : formule du binôme.** On note $c = \cos\theta$ et $s = \sin\theta$ :

  $$
  \begin{aligned}
  (c + \mathrm{i}s)^4 &= c^4 + 4c^3(\mathrm{i}s) + 6c^2(\mathrm{i}s)^2 + 4c(\mathrm{i}s)^3 + (\mathrm{i}s)^4 \\
  &= c^4 + 4\mathrm{i}c^3s - 6c^2s^2 - 4\mathrm{i}cs^3 + s^4.
  \end{aligned}
  $$

  **Étape 2 : formule de Moivre.** Ce nombre est égal à $\cos(4\theta) + \mathrm{i}\sin(4\theta)$. On identifie les parties réelles :

  $$
  \cos(4\theta) = c^4 - 6c^2s^2 + s^4.
  $$

  **Étape 3 : tout en fonction de $c$.** On remplace $s^2$ par $1 - c^2$ :

  $$
  \begin{aligned}
  \cos(4\theta) &= c^4 - 6c^2\left(1 - c^2\right) + \left(1 - c^2\right)^2 \\
  &= c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4 \\
  &= 8c^4 - 8c^2 + 1.
  \end{aligned}
  $$

  **Conclusion.** $\cos(4\theta) = 8\cos^4\theta - 8\cos^2\theta + 1$.

  **Partie B.**

  > **2. Démarche.** Formule d’Euler, binôme, puis regroupement des exponentielles conjuguées.

  **Étape 1 : Euler, puis binôme.**

  $$
  \begin{aligned}
  \cos^4 x &= \frac{\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^4}{16} \\
  &= \frac{\mathrm{e}^{4\mathrm{i}x} + 4\mathrm{e}^{2\mathrm{i}x} + 6 + 4\mathrm{e}^{-2\mathrm{i}x} + \mathrm{e}^{-4\mathrm{i}x}}{16}.
  \end{aligned}
  $$

  **Étape 2 : regroupement.** $\mathrm{e}^{4\mathrm{i}x} + \mathrm{e}^{-4\mathrm{i}x} = 2\cos(4x)$ et $\mathrm{e}^{2\mathrm{i}x} + \mathrm{e}^{-2\mathrm{i}x} = 2\cos(2x)$ :

  $$
  \cos^4 x = \frac{2\cos(4x) + 8\cos(2x) + 6}{16}.
  $$

  **Conclusion.** $\cos^4 x = \dfrac{1}{8}\cos(4x) + \dfrac{1}{2}\cos(2x) + \dfrac{3}{8}$.

  > **3. Démarche.** On isole $\cos^4 x$ dans la formule de la question 1, puis on remplace $\cos^2 x$.

  **Étape 1 : isoler $8\cos^4 x$.** D’après la question 1, $8\cos^4 x = \cos(4x) + 8\cos^2 x - 1$.

  **Étape 2 : remplacer $\cos^2 x$.**

  $$
  \begin{aligned}
  8\cos^4 x &= \cos(4x) + 8 \times \frac{1 + \cos(2x)}{2} - 1 \\
  &= \cos(4x) + 4 + 4\cos(2x) - 1 \\
  &= \cos(4x) + 4\cos(2x) + 3.
  \end{aligned}
  $$

  **Conclusion.** En divisant par $8$, on retrouve $\cos^4 x = \dfrac{1}{8}\cos(4x) + \dfrac{1}{2}\cos(2x) + \dfrac{3}{8}$.

  > **4. Démarche.** On regroupe le produit en $(\sin x\cos x)^2$, puis on linéarise $\sin^2$.

  **Étape 1 : angle double.** $\sin(2x) = 2\sin x\cos x$, donc $\sin x\cos x = \dfrac{\sin(2x)}{2}$.

  **Étape 2 : linéarisation du carré.** On utilise $\sin^2 X = \dfrac{1 - \cos(2X)}{2}$ avec $X = 2x$ :

  $$
  \begin{aligned}
  \sin^2 x\cos^2 x &= \left(\frac{\sin(2x)}{2}\right)^2 \\
  &= \frac{1}{4}\sin^2(2x) \\
  &= \frac{1}{4} \times \frac{1 - \cos(4x)}{2} \\
  &= \frac{1 - \cos(4x)}{8}.
  \end{aligned}
  $$

  **Partie C.**

  > **5. Démarche.** On intègre la forme linéarisée, terme à terme.

  **Étape 1 : primitive.** Une primitive de $x \mapsto \cos(kx)$ est $x \mapsto \dfrac{\sin(kx)}{k}$. D’après la question 2, une primitive de $\cos^4$ est :

  $$
  F(x) = \frac{\sin(4x)}{32} + \frac{\sin(2x)}{4} + \frac{3x}{8}.
  $$

  **Étape 2 : intégrale.** $\sin(2\pi) = \sin\pi = \sin 0 = 0$ :

  $$
  \begin{aligned}
  I &= F\left(\frac{\pi}{2}\right) - F(0) \\
  &= \left(0 + 0 + \frac{3}{8} \times \frac{\pi}{2}\right) - 0 \\
  &= \frac{3\pi}{16}.
  \end{aligned}
  $$

  > **6. Démarche.** Même méthode avec la linéarisation de la question 4.

  **Étape 1 : primitive.** D’après la question 4, $\sin^2 x\cos^2 x = \dfrac{1}{8} - \dfrac{1}{8}\cos(4x)$. Une primitive est :

  $$
  G(x) = \frac{x}{8} - \frac{\sin(4x)}{32}.
  $$

  **Étape 2 : intégrale.**

  $$
  \begin{aligned}
  J &= G\left(\frac{\pi}{2}\right) - G(0) \\
  &= \left(\frac{\pi}{16} - \frac{\sin(2\pi)}{32}\right) - 0 \\
  &= \frac{\pi}{16}.
  \end{aligned}
  $$

  **À retenir.** Moivre donne $\cos(n\theta)$ en fonction des puissances de $\cos\theta$ ; Euler fait le chemin inverse (linéarisation). La linéarisation est l’outil pour intégrer des puissances de cosinus et de sinus.
---
