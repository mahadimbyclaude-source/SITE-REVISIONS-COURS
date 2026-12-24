---
titre: Position et vitesse d’un oscillateur
type: application
notion: Modélisation
difficulte: Facile
ordre: 11

enonce: |
  Un objet accroché à un ressort oscille autour de sa position d’équilibre. Sa position (en cm) à l’instant $t \geq 0$ (en secondes) est :

  $$
  x(t) = 3\cos\left(2t + \frac{\pi}{3}\right).
  $$

  1. Donner l’amplitude et la période du mouvement, puis la position initiale $x(0)$.
  2. La vitesse est $v(t) = x'(t)$. Calculer $v(t)$, puis la vitesse initiale.
  3. Déterminer les instants de $\interff{0}{\pi}$ où l’objet passe par sa position d’équilibre $x = 0$.
  4. Montrer que $\lvert v(t) \rvert \leq 6$, et que $\lvert v(t) \rvert = 6$ exactement quand l’objet passe par la position d’équilibre.
  5. L’accélération est $a(t) = v'(t)$. Montrer que $a(t) = -4\,x(t)$.

indices:
  - |
    Pour $A\cos(\omega t + \varphi)$, l’amplitude est $A$ et la période $\dfrac{2\pi}{\omega}$. La dérivée de $\cos(2t + c)$ est $-2\sin(2t + c)$.
  - |
    Question 3 : résous $\cos\left(2t + \dfrac{\pi}{3}\right) = 0$, c’est-à-dire $2t + \dfrac{\pi}{3} = \dfrac{\pi}{2} + k\pi$. Question 4 : utilise $\cos^2 + \sin^2 = 1$.

correction: |
  > **1. Démarche.** On identifie la forme $A\cos(\omega t + \varphi)$ : ici $A = 3$, $\omega = 2$ et $\varphi = \dfrac{\pi}{3}$.

  **Étape 1 : amplitude et période.** $x(t)$ est de la forme $A\cos(\omega t + \varphi)$ avec $A = 3$ et $\omega = 2$. L’amplitude est $3$ cm, et la période est $T = \dfrac{2\pi}{\omega} = \dfrac{2\pi}{2} = \pi$ s.

  **Étape 2 : position initiale.** $x(0) = 3\cos\dfrac{\pi}{3} = 3 \times \dfrac{1}{2} = 1{,}5$.

  **Conclusion.** L’amplitude est $3$ cm, la période est $\pi \approx 3{,}14$ s, et l’objet part de la position $1{,}5$ cm.

  > **2. Démarche.** On dérive $\cos(u)$ avec $u(t) = 2t + \dfrac{\pi}{3}$, sans oublier le facteur $u'(t) = 2$.

  **Étape 1 : dérivée.** Avec $u(t) = 2t + \dfrac{\pi}{3}$ et $u'(t) = 2$, la dérivée de $\cos u$ est $-u'\sin u$ :

  $$
  \begin{aligned}
  v(t) &= 3 \times \left(-2\sin\left(2t + \frac{\pi}{3}\right)\right) \\
  &= -6\sin\left(2t + \frac{\pi}{3}\right).
  \end{aligned}
  $$

  **Étape 2 : vitesse initiale.**

  $$
  \begin{aligned}
  v(0) &= -6\sin\frac{\pi}{3} \\
  &= -6 \times \frac{\sqrt{3}}{2} \\
  &= -3\sqrt{3}.
  \end{aligned}
  $$

  **Conclusion.** La vitesse initiale est $-3\sqrt{3} \approx -5{,}2$ cm/s. Elle est négative : au départ, l’objet se déplace vers les positions négatives.

  > **3. Démarche.** On résout $\cos X = 0$ avec $X = 2t + \dfrac{\pi}{3}$, puis on revient à $t$ et on garde les instants de $\interff{0}{\pi}$.

  **Étape 1 : équation.** $\cos X = 0 \iff X = \dfrac{\pi}{2} + k\pi$, avec $k \in \Z$. Avec $X = 2t + \dfrac{\pi}{3}$ :

  $$
  \begin{aligned}
  & 2t + \frac{\pi}{3} = \frac{\pi}{2} + k\pi \\
  \iff\ & 2t = \frac{\pi}{6} + k\pi \\
  \iff\ & t = \frac{\pi}{12} + \frac{k\pi}{2}.
  \end{aligned}
  $$

  **Étape 2 : instants de $\interff{0}{\pi}$.**

  - $k = 0$ : $t = \dfrac{\pi}{12}$.
  - $k = 1$ : $t = \dfrac{\pi}{12} + \dfrac{6\pi}{12} = \dfrac{7\pi}{12}$.
  - $k = 2$ : $t = \dfrac{13\pi}{12} > \pi$, trop grand. Pour $k < 0$, $t < 0$.

  **Conclusion.** L’objet passe par sa position d’équilibre aux instants $\dfrac{\pi}{12} \approx 0{,}26$ s et $\dfrac{7\pi}{12} \approx 1{,}83$ s.

  > **4. Démarche.** Un sinus est compris entre $-1$ et $1$, d’où la majoration. Pour le cas d’égalité, on relie $\sin$ et $\cos$ du même angle par $\cos^2 + \sin^2 = 1$.

  **Étape 1 : majoration.** On note $X = 2t + \dfrac{\pi}{3}$. Comme $\lvert \sin X \rvert \leq 1$ :

  $$
  \lvert v(t) \rvert = 6\,\lvert \sin X \rvert \leq 6.
  $$

  **Étape 2 : cas d’égalité.** On utilise $\cos^2 X + \sin^2 X = 1$ :

  $$
  \begin{aligned}
  \lvert v(t) \rvert = 6 &\iff \lvert \sin X \rvert = 1 \\
  &\iff \sin^2 X = 1 \\
  &\iff \cos^2 X = 0 \\
  &\iff \cos X = 0 \\
  &\iff x(t) = 0.
  \end{aligned}
  $$

  **Conclusion.** La vitesse ne dépasse jamais $6$ cm/s en valeur absolue, et elle atteint cette valeur exactement au passage par la position d’équilibre.

  > **5. Démarche.** On dérive $v$ de la même façon, puis on reconnaît l’expression de $x(t)$.

  La dérivée de $\sin u$ est $u'\cos u$, avec $u'(t) = 2$ :

  $$
  \begin{aligned}
  a(t) &= -6 \times 2\cos\left(2t + \frac{\pi}{3}\right) \\
  &= -12\cos\left(2t + \frac{\pi}{3}\right) \\
  &= -4 \times 3\cos\left(2t + \frac{\pi}{3}\right) \\
  &= -4\,x(t).
  \end{aligned}
  $$

  **Conclusion.** Pour tout $t \geq 0$, $a(t) = -4\,x(t)$ : l’accélération est toujours de signe contraire à la position, elle ramène l’objet vers l’équilibre.

  **À retenir.** Pour $x(t) = A\cos(\omega t + \varphi)$, la période vaut $\dfrac{2\pi}{\omega}$, la vitesse est maximale au passage par l’équilibre, et l’accélération vérifie $a(t) = -\omega^2 x(t)$ : c’est la relation qui caractérise les oscillations en physique.
---
