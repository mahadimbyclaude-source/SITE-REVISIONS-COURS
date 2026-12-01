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

  $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, donc $\cos x = \cos\dfrac{\pi}{3} \iff x = \dfrac{\pi}{3} + 2k\pi$ ou $x = -\dfrac{\pi}{3} + 2k\pi$, avec $k \in \Z$.

  Dans $\interof{-\pi}{\pi}$ (avec $k = 0$), les solutions sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$.

  > **2. Démarche.** Même méthode avec le sinus. La deuxième famille de solutions est $\pi - a + 2k\pi$ : il faut parfois choisir $k = -1$ pour revenir dans l’intervalle.

  $\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}$, donc $x = -\dfrac{\pi}{4} + 2k\pi$ ou $x = \pi + \dfrac{\pi}{4} + 2k\pi = \dfrac{5\pi}{4} + 2k\pi$.

  Dans $\interof{-\pi}{\pi}$ : $-\dfrac{\pi}{4}$ (avec $k = 0$) et $\dfrac{5\pi}{4} - 2\pi = -\dfrac{3\pi}{4}$ (avec $k = -1$). Sur le cercle, ce sont bien les deux points d’ordonnée $-\dfrac{\sqrt{2}}{2}$.

  > **3. Démarche.** On pose $X = 2x$ et on résout $\cos X = 0$. En divisant par $2$, le « $2k\pi$ » devient « $k\pi$ » : il y a donc plus de solutions dans $\interfo{0}{2\pi}$.

  $\cos(2x) = \cos\dfrac{\pi}{2} \iff 2x = \dfrac{\pi}{2} + 2k\pi$ ou $2x = -\dfrac{\pi}{2} + 2k\pi \iff x = \dfrac{\pi}{4} + k\pi$ ou $x = -\dfrac{\pi}{4} + k\pi$.

  Dans $\interfo{0}{2\pi}$, les solutions sont $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ et $\dfrac{7\pi}{4}$.

  > **4. Démarche.** On isole $\cos x$. Avant de chercher un angle, on vérifie que la valeur est entre $-1$ et $1$.

  $3 + 2\cos x = 0 \iff \cos x = -\dfrac{3}{2}$. Or $\cos x \geq -1 > -\dfrac{3}{2}$ pour tout réel $x$ : l’équation n’a **aucune solution**.

  **À retenir.** Une équation $\cos x = c$ ou $\sin x = c$ (avec $-1 \leq c \leq 1$) a deux familles de solutions : on n’en oublie aucune, puis on choisit les valeurs de $k$ qui donnent des solutions dans l’intervalle. Avec $\cos(\omega x)$, on résout d’abord pour l’angle $\omega x$.
---
