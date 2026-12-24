---
titre: 'Utiliser $\cos^2 x + \sin^2 x = 1$'
type: application
notion: Relation fondamentale
difficulte: Moyen
ordre: 5

enonce: |
  1. Soit $x \in \interff{0}{\pi}$ tel que $\cos x = \dfrac{3}{5}$. Calculer $\sin x$.
  2. Soit $x \in \interff{\dfrac{\pi}{2}}{\pi}$ tel que $\cos x = -\dfrac{5}{13}$. Calculer $\sin x$.
  3. Soit $x \in \interff{-\dfrac{\pi}{2}}{0}$ tel que $\sin x = -\dfrac{1}{3}$. Calculer $\cos x$.

indices:
  - |
    Piste générale : $\sin^2 x = 1 - \cos^2 x$, puis il reste à choisir le signe de $\sin x$ avec l’intervalle donné.
  - |
    Plus précis : sur $\interff{0}{\pi}$, le sinus est positif. Sur $\interff{-\dfrac{\pi}{2}}{\dfrac{\pi}{2}}$, le cosinus est positif.

correction: |
  > **1. Démarche.** La relation $\cos^2 x + \sin^2 x = 1$ donne $\sin^2 x$. Il y a alors deux valeurs possibles, opposées : c’est l’intervalle qui permet de choisir le signe.

  **Étape 1 : carré du sinus.**

  $$
  \begin{aligned}
  \sin^2 x &= 1 - \cos^2 x \\
  &= 1 - \left(\frac{3}{5}\right)^2 \\
  &= \frac{25}{25} - \frac{9}{25} \\
  &= \frac{16}{25}.
  \end{aligned}
  $$

  Donc $\sin x = \dfrac{4}{5}$ ou $\sin x = -\dfrac{4}{5}$.

  **Étape 2 : signe.** Pour $x \in \interff{0}{\pi}$, le point est dans la moitié supérieure du cercle : $\sin x \geq 0$.

  **Conclusion.** $\sin x = \dfrac{4}{5}$.

  > **2. Démarche.** Même méthode. Attention au carré d’un nombre négatif : $\left(-\dfrac{5}{13}\right)^2 = +\dfrac{25}{169}$.

  **Étape 1 : carré du sinus.**

  $$
  \begin{aligned}
  \sin^2 x &= 1 - \left(-\frac{5}{13}\right)^2 \\
  &= \frac{169}{169} - \frac{25}{169} \\
  &= \frac{144}{169}.
  \end{aligned}
  $$

  Donc $\sin x = \dfrac{12}{13}$ ou $\sin x = -\dfrac{12}{13}$.

  **Étape 2 : signe.** L’intervalle $\interff{\dfrac{\pi}{2}}{\pi}$ correspond au quart en haut à gauche : $\sin x \geq 0$.

  **Conclusion.** $\sin x = \dfrac{12}{13}$.

  > **3. Démarche.** Cette fois, on connaît le sinus et on cherche le cosinus : $\cos^2 x = 1 - \sin^2 x$.

  **Étape 1 : carré du cosinus.**

  $$
  \cos^2 x = 1 - \left(-\frac{1}{3}\right)^2 = \frac{9}{9} - \frac{1}{9} = \frac{8}{9}.
  $$

  Donc $\cos x = \dfrac{\sqrt{8}}{3}$ ou $\cos x = -\dfrac{\sqrt{8}}{3}$, avec $\sqrt{8} = \sqrt{4 \times 2} = 2\sqrt{2}$.

  **Étape 2 : signe.** L’intervalle $\interff{-\dfrac{\pi}{2}}{0}$ correspond au quart en bas à droite : $\cos x \geq 0$.

  **Conclusion.** $\cos x = \dfrac{2\sqrt{2}}{3}$.

  **À retenir.** L’étape que l’on oublie le plus souvent est la justification du signe. Sans l’intervalle, il serait impossible de choisir entre les deux valeurs.
---
