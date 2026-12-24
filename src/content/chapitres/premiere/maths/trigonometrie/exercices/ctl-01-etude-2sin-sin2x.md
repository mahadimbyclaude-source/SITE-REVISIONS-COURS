---
titre: 'Étude de $f(x) = 2\sin x - \sin(2x)$'
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - trigonometrie
  - derivation
  - second-degre
ordre: 1

enonce: |
  Soit $f(x) = 2\sin x - \sin(2x)$ définie sur $\R$.

  1. Montrer que $f$ est impaire et $2\pi$-périodique. Pourquoi peut-on se limiter à l’étude sur $\interff{0}{\pi}$ ?
  2. Montrer que $f(x) = 2\sin x\,(1 - \cos x)$.
  3. Montrer que $f'(x) = 2(2\cos x + 1)(1 - \cos x)$.
  4. Étudier le signe de $f'$ sur $\interff{0}{\pi}$ et dresser le tableau de variations de $f$ sur $\interff{0}{\pi}$.
  5. Résoudre $f(x) = 0$ sur $\interff{0}{\pi}$.

indices:
  - |
    Piste générale : $\sin(2x) = 2\sin x\cos x$ et $\cos(2x) = 2\cos^2 x - 1$.
  - |
    Pour la question 3 : $f'(x) = 2\cos x - 2\cos(2x) = 2\cos x - 2(2\cos^2 x - 1) = -4\cos^2 x + 2\cos x + 2$. Factorise le trinôme en $\cos x$ : $-2(2X^2 - X - 1)$ avec $X = \cos x$ et $2X^2 - X - 1 = (2X + 1)(X - 1)$.
  - |
    Pour la question 4, $1 - \cos x \geq 0$ pour tout $x$ et il s’annule seulement en $x = 0$ sur $\interff{0}{\pi}$. Le signe de $f'$ est donc celui de $2\cos x + 1$ : positif tant que $\cos x > -\dfrac{1}{2}$.

correction: |
  > **1. Démarche.** On calcule $f(-x)$ et $f(x + 2\pi)$. On utilise ensuite la symétrie et la répétition de la courbe pour réduire l’intervalle d’étude.

  **Étape 1 : parité.** Le sinus est impair, donc pour tout réel $x$ :

  $$
  \begin{aligned}
  f(-x) &= 2\sin(-x) - \sin(-2x) \\
  &= -2\sin x + \sin(2x) \\
  &= -\left(2\sin x - \sin(2x)\right) \\
  &= -f(x).
  \end{aligned}
  $$

  $f$ est impaire.

  **Étape 2 : périodicité.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(x + 2\pi) &= 2\sin(x + 2\pi) - \sin(2x + 4\pi) \\
  &= 2\sin x - \sin(2x) \\
  &= f(x).
  \end{aligned}
  $$

  $f$ est $2\pi$-périodique.

  **Étape 3 : intervalle d’étude.** Comme $f$ est $2\pi$-périodique, il suffit de l’étudier sur un intervalle de longueur $2\pi$, par exemple $\interff{-\pi}{\pi}$. Comme elle est impaire, sa courbe est symétrique par rapport à l’origine : il suffit de connaître la moitié $\interff{0}{\pi}$.

  > **2. Démarche.** On utilise la formule de duplication $\sin(2x) = 2\sin x\cos x$, puis on met $2\sin x$ en facteur.

  $$
  \begin{aligned}
  f(x) &= 2\sin x - 2\sin x\cos x \\
  &= 2\sin x\,(1 - \cos x).
  \end{aligned}
  $$

  > **3. Démarche.** On dérive l’expression de départ, on exprime tout avec $\cos x$ grâce à $\cos(2x) = 2\cos^2 x - 1$, puis on compare avec la forme demandée.

  **Étape 1 : dérivée.** La dérivée de $\sin(2x)$ est $2\cos(2x)$. Donc $f'(x) = 2\cos x - 2\cos(2x)$.

  **Étape 2 : tout en $\cos x$.**

  $$
  \begin{aligned}
  f'(x) &= 2\cos x - 2\left(2\cos^2 x - 1\right) \\
  &= -4\cos^2 x + 2\cos x + 2.
  \end{aligned}
  $$

  **Étape 3 : on développe la forme demandée.**

  $$
  \begin{aligned}
  & 2(2\cos x + 1)(1 - \cos x) \\
  =\ & 2\left(2\cos x - 2\cos^2 x + 1 - \cos x\right) \\
  =\ & -4\cos^2 x + 2\cos x + 2.
  \end{aligned}
  $$

  **Conclusion.** Les deux expressions sont égales : $f'(x) = 2(2\cos x + 1)(1 - \cos x)$.

  > **4. Démarche.** On étudie le signe de chaque facteur sur $\interff{0}{\pi}$.

  **Étape 1 : facteur $1 - \cos x$.** Pour tout $x$, $\cos x \leq 1$, donc $1 - \cos x \geq 0$. Ce facteur ne s’annule qu’en $x = 0$ sur cet intervalle.

  **Étape 2 : facteur $2\cos x + 1$.** $2\cos x + 1 > 0 \iff \cos x > -\dfrac{1}{2}$. Sur $\interff{0}{\pi}$, le cosinus est décroissant et $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ : ce facteur est positif avant $\dfrac{2\pi}{3}$ et négatif après.

  **Étape 3 : valeurs de $f$.** $f(0) = 0$ et $f(\pi) = 0$, car $\sin 0 = \sin\pi = 0$. Avec la forme de la question 2 :

  $$
  \begin{aligned}
  f\left(\frac{2\pi}{3}\right) &= 2 \times \frac{\sqrt{3}}{2} \times \left(1 + \frac{1}{2}\right) \\
  &= \sqrt{3} \times \frac{3}{2} = \frac{3\sqrt{3}}{2}.
  \end{aligned}
  $$

  **Étape 4 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \frac{2\pi}{3} & & \pi \\
  \hline
  f'(x) & 0 & + & 0 & - & \\
  \hline
   & & & \frac{3\sqrt{3}}{2} & & \\
  f & & \nearrow & & \searrow & \\
   & 0 & & & & 0 \\
  \hline
  \end{array}
  $$

  **Conclusion.** Sur $\interff{0}{\pi}$, $f$ atteint son maximum $\dfrac{3\sqrt{3}}{2} \approx 2{,}6$ en $x = \dfrac{2\pi}{3}$.

  > **5. Démarche.** On utilise la forme factorisée de la question 2 : un produit est nul si et seulement si l’un de ses facteurs est nul.

  $$
  \begin{aligned}
  & f(x) = 0 \\
  \iff\ & \sin x = 0 \ \text{ ou } \ \cos x = 1.
  \end{aligned}
  $$

  Sur $\interff{0}{\pi}$, $\sin x = 0$ donne $x = 0$ ou $x = \pi$, et $\cos x = 1$ donne $x = 0$.

  **Conclusion.** $S = \{0\,;\,\pi\}$.

  **À retenir.** La parité et la périodicité réduisent l’intervalle d’étude : on les cherche toujours en premier. Dans la suite, la forme factorisée sert à la fois pour le signe et pour les équations.
---
