---
titre: Vrai ou faux sur les suites
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - implication
  - quantificateurs
  - Suites (Première)
ordre: 4

enonce: |
  Pour chaque implication, dire si elle est vraie ou fausse, puis le démontrer (par un raisonnement si elle est vraie, par un contre-exemple si elle est fausse). Les suites $(u_n)$ et $(v_n)$ sont définies pour $n \in \N$. On admet que pour tout réel $x$, il existe un entier naturel strictement supérieur à $x$.

  1. Si $(u_n)$ est croissante, alors elle n’est pas majorée.
  2. Si $(u_n)$ n’est pas majorée, alors elle est croissante.
  3. Si $(u_n)$ est croissante, alors elle est minorée par $u_0$.
  4. Si $(u_n)$ est arithmétique de raison $r > 0$, alors elle n’est pas majorée.
  5. Si $(u_n)$ et $(v_n)$ sont croissantes, alors la suite $(u_n + v_n)$ est croissante.
  6. Si $(u_n)$ et $(v_n)$ sont croissantes, alors la suite $(u_n v_n)$ est croissante.
  7. Écrire la réciproque de l’implication 6. Est-elle vraie ?
  8. Écrire la négation de l’implication 3. Est-elle vraie ?

indices:
  - |
    Une suite est croissante si $\forall n \in \N,\ u_{n+1} \geq u_n$, majorée si $\exists M \in \R,\ \forall n \in \N,\ u_n \leq M$. Question 1 : cherche une suite croissante qui reste négative. Question 2 : pense à $(-1)^n n$.
  - |
    Question 4 : $u_n = u_0 + nr$ ; pour un réel $M$, cherche $n$ tel que $u_0 + nr > M$. Question 6 : essaie $u_n = v_n = n - 5$. Question 7 : essaie $u_n = v_n = -n$.

correction: |
  > **1. Démarche.** On cherche une suite croissante qui reste sous une valeur fixe.

  Fausse : $u_n = -\dfrac{1}{n + 1}$ est croissante (car $\dfrac{1}{n + 1}$ diminue quand $n$ augmente) et majorée par $0$.

  > **2. Démarche.** On cherche une suite qui monte de plus en plus haut, mais pas toujours.

  Fausse : $u_n = (-1)^n n$ vaut $0$, $-1$, $2$, $-3$, $4$, … Elle n’est pas majorée (ses termes d’indice pair $u_{2k} = 2k$ dépassent tout réel), et elle n’est pas croissante, car $u_1 = -1 < 0 = u_0$.

  > **3. Démarche.** On enchaîne les inégalités de proche en proche.

  Vraie. Si $(u_n)$ est croissante, alors $u_0 \leq u_1 \leq u_2 \leq \cdots \leq u_n$ pour tout $n$ : chaque terme est supérieur ou égal à $u_0$. (En Terminale, on le démontre par récurrence.)

  > **4. Démarche.** On montre $\forall M \in \R,\ \exists n \in \N,\ u_n > M$.

  Vraie. On a $u_n = u_0 + nr$. Soit $M \in \R$, et $n$ un entier tel que $n > \dfrac{M - u_0}{r}$. Comme $r > 0$, $nr > M - u_0$, donc $u_n > M$. La suite n’est pas majorée.

  > **5. Démarche.** On additionne les inégalités.

  Vraie. Soit $n \in \N$ : $u_{n+1} \geq u_n$ et $v_{n+1} \geq v_n$, donc $u_{n+1} + v_{n+1} \geq u_n + v_n$.

  > **6. Démarche.** Multiplier des inégalités entre nombres négatifs ne marche pas : on cherche un contre-exemple de ce côté.

  Fausse : avec $u_n = v_n = n - 5$, croissantes, le produit $(n - 5)^2$ vaut $25$ pour $n = 0$ et $16$ pour $n = 1$ : il n’est pas croissant.

  > **7. Démarche.** On échange hypothèse et conclusion, puis on cherche un contre-exemple.

  Réciproque : « si $(u_n v_n)$ est croissante, alors $(u_n)$ et $(v_n)$ sont croissantes ». Fausse : avec $u_n = v_n = -n$, le produit $n^2$ est croissant, mais $(u_n)$ est décroissante.

  > **8. Démarche.** La négation d’une implication « pour toute suite » est l’existence d’un contre-exemple.

  Négation : « il existe une suite $(u_n)$ croissante et un entier $n$ tel que $u_n < u_0$ ». Elle est fausse, puisque l’implication 3 est vraie.

  **À retenir.** Pour réfuter une implication, un seul contre-exemple suffit, mais il doit vérifier l’hypothèse et contredire la conclusion. Les suites $n - 5$, $-\dfrac{1}{n + 1}$ et $(-1)^n n$ sont de bons réflexes.
---
