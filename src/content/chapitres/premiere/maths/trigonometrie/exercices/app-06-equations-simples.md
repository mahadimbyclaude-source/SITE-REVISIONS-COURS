---
titre: Résoudre des équations trigonométriques
type: application
notion: 'Équations $\cos x = a$ et $\sin x = a$'
difficulte: Moyen
ordre: 6

enonce: |
  Résoudre les équations suivantes sur l’intervalle indiqué.

  1. $\cos x = \dfrac{\sqrt{3}}{2}$ sur $\interof{-\pi}{\pi}$.
  2. $\sin x = \dfrac{1}{2}$ sur $\interfo{0}{2\pi}$.
  3. $\cos x = -\dfrac{1}{2}$ sur $\interfo{0}{2\pi}$.
  4. $\sin x = -\dfrac{\sqrt{2}}{2}$ sur $\interof{-\pi}{\pi}$.

indices:
  - |
    Piste générale : cherche d’abord un angle $\alpha$ de $\left[0\,;\,\dfrac{\pi}{2}\right]$ qui correspond à la valeur absolue de $a$, puis utilise les symétries.
  - |
    Plus précis : $\cos x = \cos\alpha$ donne $x = \alpha$ ou $x = -\alpha$ ; $\sin x = \sin\alpha$ donne $x = \alpha$ ou $x = \pi - \alpha$ (à $2\pi$ près).

correction: |
  > **1. Démarche.** On cherche un angle connu dont le cosinus vaut $\dfrac{\sqrt{3}}{2}$. Deux points du cercle ont la même abscisse : ils sont symétriques par rapport à l’axe horizontal, donc $\cos x = \cos\alpha$ donne $x = \alpha$ ou $x = -\alpha$, à $2\pi$ près.

  $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$, donc les solutions sont, à $2\pi$ près, $\dfrac{\pi}{6}$ et $-\dfrac{\pi}{6}$. Ces deux valeurs sont dans $\interof{-\pi}{\pi}$.

  **Conclusion.** $S = \left\{-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right\}$.

  > **2. Démarche.** Deux points du cercle ont la même ordonnée s’ils sont symétriques par rapport à l’axe vertical : $\sin x = \sin\alpha$ donne $x = \alpha$ ou $x = \pi - \alpha$, à $2\pi$ près.

  $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$, donc les solutions sont, à $2\pi$ près, $\dfrac{\pi}{6}$ et $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$. Elles sont dans $\interfo{0}{2\pi}$.

  **Conclusion.** $S = \left\{\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right\}$.

  > **3. Démarche.** Même règle qu’à la question 1, avec un cosinus négatif. À la fin, on vérifie que les solutions sont dans l’intervalle demandé, ici $\interfo{0}{2\pi}$.

  **Étape 1 : solutions à $2\pi$ près.** $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$, donc $x = \dfrac{2\pi}{3}$ ou $x = -\dfrac{2\pi}{3}$.

  **Étape 2 : intervalle.** $-\dfrac{2\pi}{3}$ n’est pas dans $\interfo{0}{2\pi}$ : on ajoute un tour.

  $$
  -\frac{2\pi}{3} + 2\pi = \frac{-2\pi + 6\pi}{3} = \frac{4\pi}{3}.
  $$

  **Conclusion.** $S = \left\{\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right\}$.

  > **4. Démarche.** Même règle qu’à la question 2, sur l’intervalle $\interof{-\pi}{\pi}$.

  **Étape 1 : solutions à $2\pi$ près.** $\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}$, donc $x = -\dfrac{\pi}{4}$ ou $x = \pi - \left(-\dfrac{\pi}{4}\right) = \dfrac{5\pi}{4}$.

  **Étape 2 : intervalle.** $\dfrac{5\pi}{4}$ est supérieur à $\pi$ : on retire un tour.

  $$
  \frac{5\pi}{4} - 2\pi = \frac{5\pi - 8\pi}{4} = -\frac{3\pi}{4}.
  $$

  **Conclusion.** $S = \left\{-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{4}\right\}$.

  **À retenir.** Même cosinus : $x = \alpha$ ou $x = -\alpha$. Même sinus : $x = \alpha$ ou $x = \pi - \alpha$. Les solutions dépendent de l’intervalle : on ajoute ou on retire $2\pi$ pour y entrer.
---
