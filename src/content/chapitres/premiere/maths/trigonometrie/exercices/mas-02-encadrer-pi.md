---
titre: Encadrer π avec des dérivées
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - trigonometrie
  - derivation
  - second-degre
ordre: 2
enonce: |
  Le but de l’exercice est de démontrer, pour tout réel $x \geq 0$, la chaîne d’inégalités

  $$
  x - \frac{x^3}{6} \leq \sin x \leq x
  \qquad\text{et}\qquad
  1 - \frac{x^2}{2} \leq \cos x \leq 1 - \frac{x^2}{2} + \frac{x^4}{24},
  $$

  puis de s’en servir pour encadrer le nombre $\pi$.

  On considère les fonctions définies sur $\interfo{0}{+\infty}$ par :

  $$
  f_1(x) = x - \sin x, \quad f_2(x) = \cos x - 1 + \frac{x^2}{2}, \quad f_3(x) = \sin x - x + \frac{x^3}{6}, \quad f_4(x) = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cos x.
  $$

  1. Étudier les variations de $f_1$ et en déduire que $\sin x \leq x$ pour tout $x \geq 0$.
  2. Calculer $f_2'(x)$ et l’exprimer à l’aide de $f_1$. En déduire que $\cos x \geq 1 - \dfrac{x^2}{2}$ pour tout $x \geq 0$, puis expliquer pourquoi cette inégalité est vraie pour **tout** réel $x$.
  3. Sur le même modèle, démontrer que $\sin x \geq x - \dfrac{x^3}{6}$, puis que $\cos x \leq 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$, pour tout $x \geq 0$.
  4. Encadrer $\pi$. On rappelle que $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et que $\pi < 4$.
     1. En appliquant l’inégalité de la question 2 avec $x = \dfrac{\pi}{3}$, montrer que $\pi \geq 3$.
     2. On pose $u = \left(\dfrac{\pi}{3}\right)^2$. En appliquant la dernière inégalité de la question 3 avec $x = \dfrac{\pi}{3}$, montrer que $u^2 - 12u + 12 \geq 0$.
     3. En déduire que $u \leq 6 - 2\sqrt{6}$, puis que $3 \leq \pi \leq 3\sqrt{6 - 2\sqrt{6}}$. Donner une valeur approchée au millième de la borne de droite.
  5. Sans calculatrice, donner un encadrement de $\cos(0{,}1)$ d’amplitude inférieure à $10^{-5}$.
indices:
  - |
    Piste générale : chaque fonction s’annule en $0$. Si sa dérivée est positive sur $\interfo{0}{+\infty}$, elle est croissante, donc positive sur cet intervalle. Et la dérivée de chaque fonction est la fonction précédente : $f_2' = f_1$, $f_3' = f_2$, $f_4' = f_3$.
  - |
    Plus précis : pour 4.b, $\left(\dfrac{\pi}{3}\right)^4 = u^2$ ; multiplie l’inégalité par $24$. Pour 4.c, les racines du trinôme $u^2 - 12u + 12$ sont $6 - 2\sqrt{6}$ et $6 + 2\sqrt{6}$, et $\pi < 4$ donne $u < \dfrac{16}{9}$ : il faut éliminer l’un des deux cas.
correction: |
  > **1. Démarche.** On dérive $f_1$ : le signe de $f_1'$ vient de $\cos x \leq 1$. Comme $f_1(0) = 0$ et que $f_1$ est croissante, $f_1$ est positive.

  $f_1'(x) = 1 - \cos x \geq 0$ car $\cos x \leq 1$. Donc $f_1$ est croissante sur $\interfo{0}{+\infty}$, et pour $x \geq 0$ : $f_1(x) \geq f_1(0) = 0$, c’est-à-dire $\sin x \leq x$.

  > **2. Démarche.** On dérive $f_2$ et on reconnaît $f_1$, dont on connaît maintenant le signe. Pour les $x$ négatifs, on utilise la parité.

  **Étape 1 : dérivée.** Pour $x \geq 0$ :

  $$
  f_2'(x) = -\sin x + x = f_1(x) \geq 0,
  $$

  d’après la question 1. Donc $f_2$ est croissante sur $\interfo{0}{+\infty}$.

  **Étape 2 : signe de $f_2$.** Pour $x \geq 0$, $f_2(x) \geq f_2(0)$, avec $f_2(0) = 1 - 1 + 0 = 0$. Donc $f_2(x) \geq 0$, c’est-à-dire $\cos x \geq 1 - \dfrac{x^2}{2}$.

  **Étape 3 : cas $x < 0$.** Alors $-x > 0$, et on peut appliquer l’étape 2 à $-x$ :

  $$
  \cos(-x) \geq 1 - \frac{(-x)^2}{2}.
  $$

  Or $\cos(-x) = \cos x$ et $(-x)^2 = x^2$ : on retrouve la même inégalité pour $x$.

  **Conclusion.** Pour tout réel $x$, $\cos x \geq 1 - \dfrac{x^2}{2}$.

  > **3. Démarche.** On répète le même raisonnement : la dérivée de chaque fonction est la fonction précédente, déjà connue positive.

  **Étape 1 : la fonction $f_3$.** Pour $x \geq 0$ :

  $$
  \begin{aligned}
  f_3'(x) &= \cos x - 1 + \frac{3x^2}{6} \\
  &= \cos x - 1 + \frac{x^2}{2} \\
  &= f_2(x) \geq 0.
  \end{aligned}
  $$

  Donc $f_3$ est croissante sur $\interfo{0}{+\infty}$ et $f_3(x) \geq f_3(0) = 0$, c’est-à-dire $\sin x \geq x - \dfrac{x^3}{6}$.

  **Étape 2 : la fonction $f_4$.** Pour $x \geq 0$ :

  $$
  \begin{aligned}
  f_4'(x) &= -x + \frac{4x^3}{24} + \sin x \\
  &= \sin x - x + \frac{x^3}{6} \\
  &= f_3(x) \geq 0.
  \end{aligned}
  $$

  Donc $f_4$ est croissante sur $\interfo{0}{+\infty}$ et $f_4(x) \geq f_4(0) = 1 - 1 = 0$, c’est-à-dire $\cos x \leq 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$.

  **Conclusion.** Pour tout $x \geq 0$, $\sin x \geq x - \dfrac{x^3}{6}$ et $\cos x \leq 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$.

  > **4.a. Démarche.** On remplace $x$ par $\dfrac{\pi}{3}$ et $\cos\dfrac{\pi}{3}$ par $\dfrac{1}{2}$, puis on isole $\pi$.

  $$
  \begin{aligned}
  \frac{1}{2} \geq 1 - \frac{1}{2}\left(\frac{\pi}{3}\right)^2 &\iff \left(\frac{\pi}{3}\right)^2 \geq 1 \\
  &\iff \frac{\pi}{3} \geq 1 \\
  &\iff \pi \geq 3,
  \end{aligned}
  $$

  car $\dfrac{\pi}{3}$ est positif.

  > **4.b. Démarche.** Même substitution dans l’inégalité de $f_4$, puis on multiplie par $24$ pour supprimer les fractions.

  $$
  \begin{aligned}
  & \frac{1}{2} \leq 1 - \frac{u}{2} + \frac{u^2}{24} \\
  \iff\ & 12 \leq 24 - 12u + u^2 \\
  \iff\ & u^2 - 12u + 12 \geq 0.
  \end{aligned}
  $$

  > **4.c. Démarche.** On étudie le signe du trinôme $u^2 - 12u + 12$ : il est positif à l’extérieur de ses racines. L’information $\pi < 4$ permet d’éliminer l’un des deux cas.

  **Étape 1 : racines du trinôme.**

  $$
  \begin{aligned}
  \Delta &= (-12)^2 - 4 \times 12 \\
  &= 144 - 48 \\
  &= 96,
  \end{aligned}
  $$

  et $\sqrt{96} = \sqrt{16 \times 6} = 4\sqrt{6}$. Les racines sont donc

  $$
  \frac{12 - 4\sqrt{6}}{2} = 6 - 2\sqrt{6}
  $$

  et

  $$
  \frac{12 + 4\sqrt{6}}{2} = 6 + 2\sqrt{6}.
  $$

  Le trinôme est positif ou nul si et seulement si $u \leq 6 - 2\sqrt{6}$ ou $u \geq 6 + 2\sqrt{6}$.

  **Étape 2 : éliminer un cas.** Comme $\pi < 4$ :

  $$
  u = \left(\frac{\pi}{3}\right)^2 < \left(\frac{4}{3}\right)^2 = \frac{16}{9} < 2,
  $$

  alors que $6 + 2\sqrt{6} > 6$. Le second cas est impossible, donc $u \leq 6 - 2\sqrt{6}$.

  **Étape 3 : retour à $\pi$.** Comme $\dfrac{\pi}{3} > 0$ et que la racine carrée est croissante :

  $$
  \frac{\pi}{3} \leq \sqrt{6 - 2\sqrt{6}},
  $$

  donc

  $$
  \pi \leq 3\sqrt{6 - 2\sqrt{6}}.
  $$

  **Conclusion.** $3 \leq \pi \leq 3\sqrt{6 - 2\sqrt{6}} \approx 3{,}148$. On a encadré $\pi$ à moins de $0{,}15$ près, uniquement avec des dérivées et la valeur $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.

  > **5. Démarche.** On applique l’encadrement du cosinus avec $x = 0{,}1$ et on calcule les puissances à la main.

  Avec $x = 0{,}1$ : $\dfrac{x^2}{2} = 0{,}005$ et $\dfrac{x^4}{24} = \dfrac{0{,}0001}{24} < 0{,}000005$. Donc

  $$
  0{,}995 \leq \cos(0{,}1) \leq 0{,}995 + \frac{0{,}0001}{24} < 0{,}995005.
  $$

  L’amplitude est inférieure à $5 \times 10^{-6} < 10^{-5}$. (La calculatrice, en radians, donne $\cos(0{,}1) \approx 0{,}9950042$.)

  **À retenir.** Pour démontrer une inégalité, on étudie la **différence** des deux membres. Quand la dérivée de cette différence n’a pas un signe évident, elle est parfois elle-même une différence déjà étudiée : on enchaîne alors les inégalités en dérivant plusieurs fois, en partant de $\cos x \leq 1$.
---
