---
titre: Parité et périodicité
type: application
notion: Parité et période
difficulte: Moyen
ordre: 10

enonce: |
  Pour chaque fonction, étudier la parité, puis donner une période lorsque c’est demandé.

  1. $f(x) = \sin(2x)$ : parité, et montrer que $\pi$ est une période.
  2. $g(x) = \cos x + \cos(2x)$ : parité, et montrer que $2\pi$ est une période.
  3. $h(x) = x\cos x$ : parité.

indices:
  - |
    Piste générale : $f$ est paire si $f(-x) = f(x)$ et impaire si $f(-x) = -f(x)$, pour tout $x$ de $\R$.
  - |
    Plus précis : pour montrer que $T$ est une période, vérifie que $f(x + T) = f(x)$ pour tout $x$.

correction: |
  > **1. Démarche.** Pour la parité, on calcule $f(-x)$ et on le compare à $f(x)$ et à $-f(x)$. Pour une période $T$, on vérifie que $f(x + T) = f(x)$ pour tout $x$.

  **Étape 1 : parité.** Pour tout réel $x$, comme le sinus est impair :

  $$
  \begin{aligned}
  f(-x) &= \sin(-2x) \\
  &= -\sin(2x) \\
  &= -f(x).
  \end{aligned}
  $$

  $f$ est **impaire** : sa courbe est symétrique par rapport à l’origine.

  **Étape 2 : période.** On remplace $x$ par $x + \pi$, avec des parenthèses :

  $$
  \begin{aligned}
  f(x + \pi) &= \sin\left(2(x + \pi)\right) \\
  &= \sin(2x + 2\pi) \\
  &= \sin(2x) \\
  &= f(x).
  \end{aligned}
  $$

  **Conclusion.** $f$ est impaire et $\pi$ est une période de $f$.

  > **2. Démarche.** Même méthode, avec un cosinus, qui est pair et de période $2\pi$.

  **Étape 1 : parité.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  g(-x) &= \cos(-x) + \cos(-2x) \\
  &= \cos x + \cos(2x) \\
  &= g(x).
  \end{aligned}
  $$

  $g$ est **paire** : sa courbe est symétrique par rapport à l’axe des ordonnées.

  **Étape 2 : période.**

  $$
  \begin{aligned}
  g(x + 2\pi) &= \cos(x + 2\pi) + \cos\left(2(x + 2\pi)\right) \\
  &= \cos(x + 2\pi) + \cos(2x + 4\pi) \\
  &= \cos x + \cos(2x) \\
  &= g(x).
  \end{aligned}
  $$

  Ajouter $4\pi$, c’est faire deux tours : le cosinus ne change pas.

  **Conclusion.** $g$ est paire et $2\pi$ est une période de $g$.

  > **3. Démarche.** $h$ est le produit d’une fonction impaire, $x$, et d’une fonction paire, $\cos x$. On calcule $h(-x)$.

  Pour tout réel $x$ :

  $$
  \begin{aligned}
  h(-x) &= (-x) \times \cos(-x) \\
  &= -x\cos x \\
  &= -h(x).
  \end{aligned}
  $$

  **Conclusion.** $h$ est **impaire**.

  **À retenir.** Une seule valeur ne prouve jamais la parité : le calcul doit être fait pour **tout** $x$. Plus on multiplie $x$ à l’intérieur du sinus, plus la courbe oscille vite : $\sin(2x)$ a une période deux fois plus courte que $\sin x$.
---
