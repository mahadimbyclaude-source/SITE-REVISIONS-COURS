---
titre: Mesure principale d’un angle
type: application
notion: Mesure principale
difficulte: Moyen
ordre: 4

enonce: |
  Déterminer la mesure principale (dans $\interof{-\pi}{\pi}$) de chacun des angles suivants.

  1. $\dfrac{13\pi}{3}$
  2. $-\dfrac{7\pi}{4}$
  3. $\dfrac{25\pi}{6}$
  4. $\dfrac{100\pi}{3}$

indices:
  - |
    Piste générale : retranche ou ajoute des multiples de $2\pi$ jusqu’à tomber dans $\interof{-\pi}{\pi}$.
  - |
    Plus précis : pour la 4, $\dfrac{100\pi}{3} = 33\pi + \dfrac{\pi}{3}$. Cherche le nombre de tours complets : $\dfrac{100\pi}{3} - 2k\pi$ avec $k = 17$.

correction: |
  > **1. Démarche.** Ajouter ou enlever $2\pi$, c’est faire un tour complet : le point ne change pas. On retire donc des tours jusqu’à obtenir une mesure dans $\interof{-\pi}{\pi}$.

  On écrit $2\pi = \dfrac{6\pi}{3}$. En retirant deux tours, soit $4\pi = \dfrac{12\pi}{3}$ :

  $$
  \frac{13\pi}{3} - 4\pi = \frac{13\pi - 12\pi}{3} = \frac{\pi}{3}.
  $$

  $\dfrac{\pi}{3}$ est bien dans $\interof{-\pi}{\pi}$.

  **Conclusion.** La mesure principale est $\dfrac{\pi}{3}$.

  > **2. Démarche.** L’angle est inférieur à $-\pi$ : on **ajoute** un tour, avec $2\pi = \dfrac{8\pi}{4}$.

  $$
  -\frac{7\pi}{4} + 2\pi = \frac{-7\pi + 8\pi}{4} = \frac{\pi}{4}.
  $$

  **Conclusion.** La mesure principale est $\dfrac{\pi}{4}$.

  > **3. Démarche.** Un tour vaut $2\pi = \dfrac{12\pi}{6}$. On cherche combien de tours il y a dans $\dfrac{25\pi}{6}$ : comme $25 = 2 \times 12 + 1$, il y en a deux.

  $$
  \frac{25\pi}{6} - 4\pi = \frac{25\pi - 24\pi}{6} = \frac{\pi}{6}.
  $$

  **Conclusion.** La mesure principale est $\dfrac{\pi}{6}$.

  > **4. Démarche.** L’angle est grand : on estime d’abord le nombre de tours. $\dfrac{100}{3} \approx 33{,}3$, et on cherche le nombre **pair** le plus proche, car un tour vaut $2\pi$. C’est $34$.

  On retire $34\pi = 17 \times 2\pi$, soit $17$ tours :

  $$
  \begin{aligned}
  \frac{100\pi}{3} - 34\pi &= \frac{100\pi - 102\pi}{3} \\
  &= -\frac{2\pi}{3}.
  \end{aligned}
  $$

  $-\dfrac{2\pi}{3}$ est bien dans $\interof{-\pi}{\pi}$.

  **Conclusion.** La mesure principale est $-\dfrac{2\pi}{3}$.

  **À retenir.** On ne retire que des multiples de $2\pi$, jamais $\pi$ seul. Pour un grand angle $k\pi$, on cherche le nombre pair le plus proche de $k$ : on tombe directement dans le bon intervalle.
---
