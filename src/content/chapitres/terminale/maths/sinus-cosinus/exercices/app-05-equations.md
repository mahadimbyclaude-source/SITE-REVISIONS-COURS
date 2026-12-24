---
titre: Résoudre des équations trigonométriques
type: application
notion: Équations et inéquations
difficulte: Facile
ordre: 5

enonce: |
  1. Résoudre dans $\R$ l’équation $\cos x = \dfrac{1}{2}$, puis donner ses solutions dans $\interof{-\pi}{\pi}$.
  2. Résoudre dans $\interof{-\pi}{\pi}$ l’équation $\sin x = -\dfrac{\sqrt{2}}{2}$.
  3. Résoudre dans $\interfo{0}{2\pi}$ l’équation $\cos(2x) = 0$.
  4. Résoudre dans $\R$ l’équation $3 + 2\cos x = 0$.

indices:
  - |
    Trouve une valeur remarquable $a$ telle que $\cos a = c$ (ou $\sin a = c$), puis utilise : $\cos x = \cos a \iff x = \pm a + 2k\pi$, et $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$.
  - |
    Pour la question 3, résous d’abord pour l’angle $2x$, puis divise par $2$ : la période devient $k\pi$. Pour la question 4, isole $\cos x$ et regarde si la valeur obtenue est possible.

correction: |
  > **1. Démarche.** On cherche un angle remarquable dont le cosinus vaut $\dfrac{1}{2}$, puis on écrit les deux familles de solutions. On sélectionne enfin celles qui sont dans l’intervalle.

  **Étape 1 : angle de référence.** $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, donc l’équation s’écrit $\cos x = \cos\dfrac{\pi}{3}$.

  **Étape 2 : solutions dans $\R$.** Deux angles ont le même cosinus s’ils sont égaux ou opposés, à un multiple de $2\pi$ près :

  $$
  x = \frac{\pi}{3} + 2k\pi \ \text{ou}\ x = -\frac{\pi}{3} + 2k\pi, \quad k \in \Z.
  $$

  **Étape 3 : solutions dans $\interof{-\pi}{\pi}$.** Seule la valeur $k = 0$ donne des nombres de cet intervalle.

  **Conclusion.** Dans $\interof{-\pi}{\pi}$, les solutions sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$.

  > **2. Démarche.** Même méthode avec le sinus. La deuxième famille de solutions est $\pi - a + 2k\pi$ : il faut parfois choisir $k = -1$ pour revenir dans l’intervalle.

  **Étape 1 : angle de référence.** $\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}$, donc l’équation s’écrit $\sin x = \sin\left(-\dfrac{\pi}{4}\right)$.

  **Étape 2 : solutions dans $\R$.** Deux angles ont le même sinus s’ils sont égaux ou si leur somme est $\pi$, à un multiple de $2\pi$ près :

  $$
  \begin{aligned}
  x &= -\frac{\pi}{4} + 2k\pi \ \text{ou}\ x \\
  &= \pi + \frac{\pi}{4} + 2k\pi, \qquad k \in \Z.
  \end{aligned}
  $$

  **Étape 3 : solutions dans $\interof{-\pi}{\pi}$.**

  - Première famille, avec $k = 0$ : $-\dfrac{\pi}{4}$.
  - Seconde famille : $\dfrac{5\pi}{4} > \pi$, donc on prend $k = -1$ : $\dfrac{5\pi}{4} - 2\pi = -\dfrac{3\pi}{4}$.

  **Conclusion.** Dans $\interof{-\pi}{\pi}$, les solutions sont $-\dfrac{3\pi}{4}$ et $-\dfrac{\pi}{4}$. Ce sont bien les deux points du cercle d’ordonnée $-\dfrac{\sqrt{2}}{2}$.

  > **3. Démarche.** On pose $X = 2x$ et on résout $\cos X = 0$. En divisant par $2$, le « $2k\pi$ » devient « $k\pi$ » : il y a donc plus de solutions dans $\interfo{0}{2\pi}$.

  **Étape 1 : équation en $X = 2x$.** $\cos\dfrac{\pi}{2} = 0$, donc $\cos(2x) = 0$ équivaut à :

  $$
  \begin{aligned}
  2x &= \frac{\pi}{2} + 2k\pi \ \text{ou}\ 2x \\
  &= -\frac{\pi}{2} + 2k\pi, \qquad k \in \Z.
  \end{aligned}
  $$

  **Étape 2 : retour à $x$.** On divise **tout** par $2$, y compris $2k\pi$ :

  $$
  x = \frac{\pi}{4} + k\pi \ \text{ou}\ x = -\frac{\pi}{4} + k\pi, \quad k \in \Z.
  $$

  **Étape 3 : solutions dans $\interfo{0}{2\pi}$.**

  - Première famille : $\dfrac{\pi}{4}$ ($k = 0$) et $\dfrac{5\pi}{4}$ ($k = 1$).
  - Seconde famille : $\dfrac{3\pi}{4}$ ($k = 1$) et $\dfrac{7\pi}{4}$ ($k = 2$).

  **Conclusion.** Dans $\interfo{0}{2\pi}$, les solutions sont $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ et $\dfrac{7\pi}{4}$.

  > **4. Démarche.** On isole $\cos x$. Avant de chercher un angle, on vérifie que la valeur est entre $-1$ et $1$.

  **Étape 1 : isoler le cosinus.** $3 + 2\cos x = 0 \iff 2\cos x = -3 \iff \cos x = -\dfrac{3}{2}$.

  **Étape 2 : comparaison.** Pour tout réel $x$, $\cos x \geq -1$, et $-1 > -\dfrac{3}{2}$. Le cosinus ne peut donc pas valoir $-\dfrac{3}{2}$.

  **Conclusion.** L’équation $3 + 2\cos x = 0$ n’a **aucune solution**.

  **À retenir.** Une équation $\cos x = c$ ou $\sin x = c$ (avec $-1 \leq c \leq 1$) a deux familles de solutions : on n’en oublie aucune, puis on choisit les valeurs de $k$ qui donnent des solutions dans l’intervalle. Avec $\cos(\omega x)$, on résout d’abord pour l’angle $\omega x$.
---
