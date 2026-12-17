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

  Soit $x \in \R$ : $f(-x) = (-x)^4 - 3(-x)^2 + 1 = x^4 - 3x^2 + 1 = f(x)$. Donc $f$ est paire.

  > **2. Démarche.** Même méthode.

  Soit $x \in \R$ : $g(-x) = (-x)^3 - 2(-x) = -x^3 + 2x = -(x^3 - 2x) = -g(x)$. Donc $g$ est impaire.

  > **3. Démarche.** On nie les définitions, puis on cherche un réel qui convient.

  « $h$ n’est pas paire » s’écrit $\exists x \in \R,\ h(-x) \neq h(x)$, et « $h$ n’est pas impaire » s’écrit $\exists x \in \R,\ h(-x) \neq -h(x)$.

  Pour $x = 1$ : $h(-1) = 1 - 1 = 0$ et $h(1) = 2$. Comme $0 \neq 2$ et $0 \neq -2$, le réel $1$ montre à la fois que $h$ n’est pas paire et qu’elle n’est pas impaire.

  > **4. Démarche.** On utilise les deux égalités pour un réel quelconque.

  Si $f$ est paire et impaire, soit $x \in \R$ : $f(x) = f(-x) = -f(x)$, donc $2f(x) = 0$ et $f(x) = 0$. Réciproquement, la fonction nulle est paire et impaire. C’est donc la seule.

  **À retenir.** « Ni paire, ni impaire » est possible : la négation de « paire » n’est pas « impaire ».
---
