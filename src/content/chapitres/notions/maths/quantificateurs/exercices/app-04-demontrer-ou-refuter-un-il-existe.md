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

  Vraie : pour $x = 2$, $2^3 - 3 \times 2 = 8 - 6 = 2$. ($x = -1$ convient aussi.)

  > **2. Démarche.** Les puissances de $2$ finissent par dépasser les cubes : on teste quelques valeurs.

  Vraie : pour $n = 10$, $2^{10} = 1024 > 1000 = 10^3$.

  > **3. Démarche.** Pour réfuter, on montre que l’équation n’a aucune solution, avec le discriminant.

  Fausse : $\Delta = 1 - 4 = -3 < 0$, donc $x^2 + x + 1 \neq 0$ pour tout réel $x$.

  > **4. Démarche.** Le discriminant garantit l’existence sans calculer les solutions.

  Vraie : $\Delta = 25 - 12 = 13 > 0$, donc l’équation a deux solutions réelles, $\dfrac{5 - \sqrt{13}}{2}$ et $\dfrac{5 + \sqrt{13}}{2}$.

  > **5. Démarche.** On résout l’équation, puis on vérifie que la solution est dans $\N$.

  Vraie : $3n + 1 = 2n + 7 \iff n = 6$, et $6 \in \N$.

  > **6. Démarche.** Même chose : la solution doit appartenir à l’ensemble indiqué.

  $4n + 1 = 2n + 8 \iff n = \dfrac{7}{2}$, qui n’est pas un entier : la proposition est fausse dans $\N$. Elle devient vraie dans $\R$, avec $x = \dfrac{7}{2}$.

  **À retenir.** L’ensemble fait partie de la proposition : changer $\N$ en $\R$ peut changer sa valeur de vérité.
---
