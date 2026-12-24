---
titre: Résoudre sans perdre ni ajouter de solutions
type: application
notion: Réciproque et équivalence
difficulte: Moyen
ordre: 4

enonce: |
  1. Un élève résout l’équation $\sqrt{x + 6} = x$ ainsi :
     $$
     \sqrt{x + 6} = x \iff x + 6 = x^2 \iff x^2 - x - 6 = 0 \iff (x = 3 \text{ ou } x = -2).
     $$
     Quelle étape est fausse ? Corriger la résolution.
  2. Un autre élève résout $x^2 = 5x$ en divisant par $x$, et trouve $x = 5$. Quelle solution a-t-il perdue ? Pourquoi ? Résoudre correctement.
  3. Résoudre l’équation $(x - 1)^2 = (2x + 1)^2$ par une chaîne d’équivalences.

indices:
  - |
    Élever au carré donne seulement une implication : il faut vérifier les solutions, ou utiliser $\sqrt{A} = B \iff (B \geq 0 \text{ et } A = B^2)$. Diviser par $x$ n’est possible que si $x \neq 0$.
  - |
    Question 3 : passe tout dans le même membre et factorise $a^2 - b^2 = (a - b)(a + b)$, plutôt que de « prendre la racine ».

correction: |
  > **1. Démarche.** On repère l’étape où l’on a élevé au carré : elle ne marche que dans un sens.

  **Étape 1 : trouver l’erreur.** C’est la première étape. Si $\sqrt{x + 6} = x$, alors $x + 6 = x^2$. Mais la réciproque est fausse : si $x + 6 = x^2$, on sait seulement que $\sqrt{x + 6} = |x|$. On a donc écrit $\iff$ au lieu de $\Rightarrow$.

  **Étape 2 : résolution correcte.** Une racine carrée est positive : on ajoute la condition $x \geq 0$.

  $$
  \begin{aligned}
  &\ \sqrt{x + 6} = x \\
  \iff&\ x \geq 0 \text{ et } x + 6 = x^2 \\
  \iff&\ x \geq 0 \text{ et } x^2 - x - 6 = 0 \\
  \iff&\ x \geq 0 \text{ et } (x = 3 \text{ ou } x = -2) \\
  \iff&\ x = 3.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{3\}$.

  *Vérification :* $\sqrt{3 + 6} = 3$, mais $\sqrt{-2 + 6} = 2 \neq -2$.

  > **2. Démarche.** On ne peut diviser par $x$ que si $x \neq 0$ : on factorise plutôt.

  **Étape 1 : la solution perdue.** C’est $x = 0$, car $0^2 = 5 \times 0$. On ne peut diviser par $x$ que si $x \neq 0$ : en divisant, l’élève a exclu cette valeur sans le dire.

  **Étape 2 : résolution correcte.** On met tout dans le même membre, puis on factorise :

  $$
  \begin{aligned}
  x^2 = 5x &\iff x^2 - 5x = 0 \\
  &\iff x(x - 5) = 0 \\
  &\iff x = 0 \text{ ou } x = 5.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{0\,;\,5\}$.

  > **3. Démarche.** On factorise la différence de deux carrés, puis on applique la règle du produit nul.

  **Étape 1 : factorisation.** On utilise $A^2 - B^2 = (A - B)(A + B)$, avec $A = x - 1$ et $B = 2x + 1$ :

  $$
  \begin{aligned}
  &\ (x - 1)^2 = (2x + 1)^2 \\
  \iff&\ (x - 1)^2 - (2x + 1)^2 = 0 \\
  \iff&\ (x - 1 - 2x - 1)(x - 1 + 2x + 1) = 0 \\
  \iff&\ (-x - 2) \times 3x = 0 \\
  \iff&\ -x - 2 = 0 \text{ ou } 3x = 0 \\
  \iff&\ x = -2 \text{ ou } x = 0.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{-2\,;\,0\}$.

  *Vérification :* pour $x = -2$, $(-3)^2 = 9$ des deux côtés ; pour $x = 0$, $(-1)^2 = 1$ et $1^2 = 1$.

  **À retenir.** Chaque « $\iff$ » d’une résolution doit marcher dans les deux sens. Après une étape qui n’est qu’une implication, on vérifie les solutions dans l’équation de départ.
---
