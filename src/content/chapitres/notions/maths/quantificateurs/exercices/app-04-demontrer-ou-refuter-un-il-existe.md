---
titre: Démontrer ou réfuter un « il existe »
type: application
notion: Il existe
difficulte: Moyen
ordre: 4

enonce: |
  Dire si chaque proposition est vraie ou fausse, en justifiant.

  1. $\exists x \in \R,\ x^3 - 3x = 2$
  2. $\exists n \in \N,\ n \geq 2 \text{ et } 2^n > n^3$
  3. $\exists x \in \R,\ x^2 + x + 1 = 0$
  4. $\exists x \in \R,\ x^2 - 5x + 3 = 0$
  5. $\exists n \in \N,\ 3n + 1 = 2n + 7$
  6. $\exists n \in \N,\ 4n + 1 = 2n + 8$. Que se passe-t-il si on remplace $\N$ par $\R$ ?

indices:
  - |
    Pour démontrer un « il existe », il suffit de donner un exemple et de le vérifier, ou d’utiliser le discriminant. Pour le réfuter, il faut montrer que **aucun** élément ne convient.
  - |
    Question 1 : essaie de petits entiers. Question 2 : compare $2^{10}$ et $10^3$. Question 6 : résous l’équation, puis regarde si la solution est un entier.

correction: |
  > **1. Démarche.** On cherche un exemple parmi les petits entiers.

  **Étape 1 : essai.** Pour $x = 2$ :

  $$
  x^3 - 3x = 8 - 6 = 2.
  $$

  **Conclusion.** Le réel $2$ convient : la proposition est vraie.

  *Remarque :* $x = -1$ convient aussi, car $-1 + 3 = 2$.

  > **2. Démarche.** Les puissances de $2$ finissent par dépasser les cubes : on teste quelques valeurs.

  **Étape 1 : essai.** Pour $n = 10$, $2^{10} = 1\,024$ et $10^3 = 1\,000$. De plus, $10 \geq 2$.

  **Conclusion.** $1\,024 > 1\,000$, donc $n = 10$ convient : la proposition est vraie.

  > **3. Démarche.** Pour réfuter, on montre que l’équation n’a aucune solution, avec le discriminant.

  **Étape 1 : discriminant.** $\Delta = 1^2 - 4 \times 1 \times 1 = -3 < 0$.

  **Étape 2 : interprétation.** L’équation n’a aucune solution réelle : pour tout réel $x$, $x^2 + x + 1 \neq 0$.

  **Conclusion.** La proposition est fausse.

  > **4. Démarche.** Le discriminant garantit l’existence sans calculer les solutions.

  **Étape 1 : discriminant.** $\Delta = (-5)^2 - 4 \times 1 \times 3 = 25 - 12 = 13 > 0$.

  **Étape 2 : interprétation.** L’équation a deux solutions réelles, donc elle en a au moins une.

  **Conclusion.** La proposition est vraie.

  *Remarque :* les solutions sont $\dfrac{5 - \sqrt{13}}{2}$ et $\dfrac{5 + \sqrt{13}}{2}$, mais il n’est pas nécessaire de les calculer.

  > **5. Démarche.** On résout l’équation, puis on vérifie que la solution est dans $\N$.

  **Étape 1 : résolution.**

  $$
  \begin{aligned}
  & 3n + 1 = 2n + 7 \\
  \iff\ & 3n - 2n = 7 - 1 \\
  \iff\ & n = 6.
  \end{aligned}
  $$

  **Étape 2 : ensemble.** $6$ est un entier naturel.

  **Conclusion.** La proposition est vraie.

  > **6. Démarche.** Même chose : la solution doit appartenir à l’ensemble indiqué.

  **Étape 1 : résolution.**

  $$
  \begin{aligned}
  4n + 1 = 2n + 8 &\iff 2n = 7 \\
  &\iff n = \frac{7}{2}.
  \end{aligned}
  $$

  **Étape 2 : dans $\N$.** La seule solution, $\dfrac{7}{2} = 3{,}5$, n’est pas un entier. La proposition est donc fausse.

  **Étape 3 : dans $\R$.** $\dfrac{7}{2}$ est un réel. La proposition $\exists x \in \R,\ 4x + 1 = 2x + 8$ est donc vraie.

  **Conclusion.** La proposition est fausse avec $\N$, et vraie avec $\R$.

  **À retenir.** L’ensemble fait partie de la proposition : changer $\N$ en $\R$ peut changer sa valeur de vérité.
---
