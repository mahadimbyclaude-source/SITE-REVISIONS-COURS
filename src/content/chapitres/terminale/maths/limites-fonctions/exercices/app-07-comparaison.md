---
titre: Limite infinie par comparaison
type: application
notion: Comparaison et encadrement
difficulte: Facile
ordre: 7

enonce: |
  Déterminer la limite en $+\infty$ de chacune des fonctions suivantes.

  1. $f(x) = x^2 + \cos x$
  2. $g(x) = -x + 2\sin x$
  3. $h(x) = x^3(2 + \sin x)$

indices:
  - |
    $\cos x$ et $\sin x$ n’ont pas de limite en $+\infty$, mais ils sont compris entre $-1$ et $1$. Minore ou majore la fonction par une fonction plus simple.
  - |
    Pour $h$ : $2 + \sin x \geq 1$, et pour $x > 0$ on peut multiplier par $x^3 > 0$ sans changer le sens de l’inégalité.

correction: |
  > **1. Démarche.** $\cos x$ n’a pas de limite en $+\infty$, mais il reste entre $-1$ et $1$. On s’attend à $+\infty$ : on **minore** $f(x)$.

  **Étape 1 : minoration.** Pour tout réel $x$, $\cos x \geq -1$. On ajoute $x^2$ :

  $$
  f(x) \geq x^2 - 1.
  $$

  **Étape 2 : limite.** $\lim\limits_{x \to +\infty} (x^2 - 1) = +\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  > **2. Démarche.** Le terme $-x$ tend vers $-\infty$ : on **majore** $g(x)$ par une fonction qui tend vers $-\infty$.

  **Étape 1 : majoration.** Pour tout réel $x$, $\sin x \leq 1$, donc $2\sin x \leq 2$. On ajoute $-x$ :

  $$
  g(x) \leq -x + 2.
  $$

  **Étape 2 : limite.** $\lim\limits_{x \to +\infty} (-x + 2) = -\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{x \to +\infty} g(x) = -\infty$.

  > **3. Démarche.** On minore le facteur $2 + \sin x$ par un nombre **strictement positif**, puis on multiplie par $x^3$.

  **Étape 1 : minoration du facteur.** Pour tout réel $x$, $\sin x \geq -1$, donc $2 + \sin x \geq 1$.

  **Étape 2 : multiplication.** Pour $x > 0$, $x^3 > 0$, donc le sens de l’inégalité est conservé :

  $$
  h(x) = x^3(2 + \sin x) \geq x^3.
  $$

  **Étape 3 : limite.** $\lim\limits_{x \to +\infty} x^3 = +\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{x \to +\infty} h(x) = +\infty$.

  **À retenir.** Minorer pour montrer $+\infty$, majorer pour montrer $-\infty$. Avec $x^3(1 + \sin x)$, la méthode échouerait : la minoration serait $h(x) \geq 0$, qui n’apprend rien.
---
