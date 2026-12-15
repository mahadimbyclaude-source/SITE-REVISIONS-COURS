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

  Avec $c = \cos\theta$ et $s = \sin\theta$ : $(c + \mathrm{i}s)^4 = c^4 + 4\mathrm{i}c^3s - 6c^2s^2 - 4\mathrm{i}cs^3 + s^4$. D’après la formule de Moivre, sa partie réelle est $\cos(4\theta)$ :

  $$
  \cos(4\theta) = c^4 - 6c^2s^2 + s^4.
  $$

  Avec $s^2 = 1 - c^2$ : $\cos(4\theta) = c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4 = 8c^4 - 8c^2 + 1$.

  **Partie B.**

  > **2. Démarche.** Formule d’Euler, binôme, puis regroupement des exponentielles conjuguées.

  $$
  \cos^4 x = \frac{\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^4}{16} = \frac{\left(\mathrm{e}^{4\mathrm{i}x} + \mathrm{e}^{-4\mathrm{i}x}\right) + 4\left(\mathrm{e}^{2\mathrm{i}x} + \mathrm{e}^{-2\mathrm{i}x}\right) + 6}{16} = \frac{2\cos(4x) + 8\cos(2x) + 6}{16}.
  $$

  Donc $\cos^4 x = \dfrac{1}{8}\cos(4x) + \dfrac{1}{2}\cos(2x) + \dfrac{3}{8}$.

  > **3. Démarche.** On isole $\cos^4 x$ dans la formule de la question 1, puis on remplace $\cos^2 x$.

  $8\cos^4 x = \cos(4x) + 8\cos^2 x - 1 = \cos(4x) + 4\big(1 + \cos(2x)\big) - 1 = \cos(4x) + 4\cos(2x) + 3$. En divisant par $8$, on retrouve le résultat.

  > **4. Démarche.** On regroupe le produit en $(\sin x\cos x)^2$, puis on linéarise $\sin^2$.

  $\sin^2 x\cos^2 x = \left(\dfrac{\sin(2x)}{2}\right)^2 = \dfrac{\sin^2(2x)}{4} = \dfrac{1}{4} \times \dfrac{1 - \cos(4x)}{2} = \dfrac{1 - \cos(4x)}{8}$.

  **Partie C.**

  > **5. Démarche.** On intègre la forme linéarisée, terme à terme.

  Une primitive de $\cos^4$ est $F(x) = \dfrac{\sin(4x)}{32} + \dfrac{\sin(2x)}{4} + \dfrac{3x}{8}$. Comme $\sin(2\pi) = \sin\pi = \sin 0 = 0$ :

  $$
  I = F\left(\frac{\pi}{2}\right) - F(0) = 0 + 0 + \frac{3\pi}{16} - 0 = \frac{3\pi}{16}.
  $$

  > **6. Démarche.** Même méthode avec la linéarisation de la question 4.

  Une primitive est $G(x) = \dfrac{x}{8} - \dfrac{\sin(4x)}{32}$, donc $J = \dfrac{\pi}{16} - \dfrac{\sin(2\pi)}{32} - 0 = \dfrac{\pi}{16}$.

  Conclusion : $\cos(4\theta) = 8\cos^4\theta - 8\cos^2\theta + 1$, $\cos^4 x = \dfrac{1}{8}\cos(4x) + \dfrac{1}{2}\cos(2x) + \dfrac{3}{8}$, $I = \dfrac{3\pi}{16}$ et $J = \dfrac{\pi}{16}$.

  **À retenir.** Moivre donne $\cos(n\theta)$ en fonction des puissances de $\cos\theta$ ; Euler fait le chemin inverse (linéarisation). La linéarisation est l’outil pour intégrer des puissances de cosinus et de sinus.
---
