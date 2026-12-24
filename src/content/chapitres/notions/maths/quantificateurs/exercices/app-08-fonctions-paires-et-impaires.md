---
titre: Fonctions paires et impaires
type: application
notion: Définitions
difficulte: Moyen
ordre: 8

enonce: |
  Une fonction $f$ définie sur $\R$ est **paire** si $\forall x \in \R,\ f(-x) = f(x)$, et **impaire** si $\forall x \in \R,\ f(-x) = -f(x)$.

  1. Montrer que la fonction $f$ définie par $f(x) = x^4 - 3x^2 + 1$ est paire.
  2. Montrer que la fonction $g$ définie par $g(x) = x^3 - 2x$ est impaire.
  3. On considère $h(x) = x^2 + x$. Écrire avec des quantificateurs « $h$ n’est pas paire » et « $h$ n’est pas impaire », puis montrer que $h$ n’est ni paire, ni impaire.
  4. Déterminer toutes les fonctions définies sur $\R$ qui sont à la fois paires et impaires.

indices:
  - |
    Pour montrer qu’une fonction est paire : « Soit $x \in \R$ », puis calcule $f(-x)$. Pour montrer qu’elle ne l’est pas : un seul réel suffit.
  - |
    Question 3 : essaie $x = 1$. Question 4 : si $f$ est paire et impaire, alors $f(x) = f(-x) = -f(x)$.

correction: |
  > **1. Démarche.** On calcule $f(-x)$ pour un réel $x$ quelconque.

  Soit $x$ un réel quelconque. Une puissance paire supprime le signe moins : $(-x)^4 = x^4$ et $(-x)^2 = x^2$.

  $$
  \begin{aligned}
  f(-x) &= (-x)^4 - 3(-x)^2 + 1 \\
  &= x^4 - 3x^2 + 1 \\
  &= f(x).
  \end{aligned}
  $$

  **Conclusion.** $f(-x) = f(x)$ pour tout réel $x$ : $f$ est paire.

  > **2. Démarche.** Même méthode.

  Soit $x$ un réel quelconque. Une puissance impaire garde le signe moins : $(-x)^3 = -x^3$.

  $$
  \begin{aligned}
  g(-x) &= (-x)^3 - 2(-x) \\
  &= -x^3 + 2x \\
  &= -(x^3 - 2x) \\
  &= -g(x).
  \end{aligned}
  $$

  **Conclusion.** $g(-x) = -g(x)$ pour tout réel $x$ : $g$ est impaire.

  > **3. Démarche.** On nie les définitions, puis on cherche un réel qui convient.

  **Étape 1 : négations.** « Pour tout » devient « il existe », et $=$ devient $\neq$ :

  - « $h$ n’est pas paire » : $\exists x \in \R,\ h(-x) \neq h(x)$ ;
  - « $h$ n’est pas impaire » : $\exists x \in \R,\ h(-x) \neq -h(x)$.

  **Étape 2 : contre-exemple.** Pour $x = 1$ :

  - $h(1) = 1^2 + 1 = 2$ ;
  - $h(-1) = (-1)^2 - 1 = 0$.

  Or $0 \neq 2$, donc $h(-1) \neq h(1)$. De plus, $0 \neq -2$, donc $h(-1) \neq -h(1)$.

  **Conclusion.** $h$ n’est ni paire, ni impaire.

  > **4. Démarche.** On utilise les deux égalités pour un réel quelconque.

  **Étape 1 : condition nécessaire.** On suppose que $f$ est paire et impaire. Soit $x$ un réel quelconque. $f(-x) = f(x)$ et $f(-x) = -f(x)$, donc :

  $$
  \begin{aligned}
  f(x) = -f(x) &\iff 2f(x) = 0 \\
  &\iff f(x) = 0.
  \end{aligned}
  $$

  $f$ est donc la fonction nulle.

  **Étape 2 : réciproque.** Si $f$ est la fonction nulle, alors $f(-x) = 0 = f(x)$ et $f(-x) = 0 = -f(x)$ : elle est paire et impaire.

  **Conclusion.** La fonction nulle est la seule fonction à la fois paire et impaire.

  **À retenir.** « Ni paire, ni impaire » est possible : la négation de « paire » n’est pas « impaire ».
---
