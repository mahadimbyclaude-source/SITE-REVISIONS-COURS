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

  **Contre-exemple.** On considère $u_n = -\dfrac{1}{n + 1}$.

  - Elle est croissante : quand $n$ augmente, $\dfrac{1}{n + 1}$ diminue, donc $-\dfrac{1}{n + 1}$ augmente.
  - Elle est majorée par $0$, car $-\dfrac{1}{n + 1} < 0$ pour tout $n$.

  **Conclusion.** L’implication est fausse.

  > **2. Démarche.** On cherche une suite qui monte de plus en plus haut, mais pas toujours.

  **Contre-exemple.** On considère $u_n = (-1)^n n$. Ses premiers termes sont $0$, $-1$, $2$, $-3$, $4$.

  - Elle n’est pas majorée : $u_{2k} = 2k$, et ces termes dépassent n’importe quel réel.
  - Elle n’est pas croissante : $u_1 = -1 < 0 = u_0$.

  **Conclusion.** L’implication est fausse.

  > **3. Démarche.** On enchaîne les inégalités de proche en proche.

  On suppose que $(u_n)$ est croissante. Chaque terme est inférieur ou égal au suivant. Pour tout entier naturel $n$ :

  $$
  u_0 \leq u_1 \leq u_2 \leq \cdots \leq u_n.
  $$

  Donc $u_n \geq u_0$ pour tout $n$.

  **Conclusion.** L’implication est vraie : une suite croissante est minorée par son premier terme.

  *Remarque :* en Terminale, on rédige cette démonstration par récurrence.

  > **4. Démarche.** On montre $\forall M \in \R,\ \exists n \in \N,\ u_n > M$.

  **Étape 1 : ce qu’il faut montrer.** $\forall M \in \R,\ \exists n \in \N,\ u_n > M$.

  **Étape 2 : recherche de $n$.** La suite est arithmétique : $u_n = u_0 + nr$. Comme $r > 0$ :

  $$
  \begin{aligned}
  u_n > M &\iff nr > M - u_0 \\
  &\iff n > \frac{M - u_0}{r}.
  \end{aligned}
  $$

  Il existe un entier naturel strictement supérieur à $\dfrac{M - u_0}{r}$ : pour cet entier, $u_n > M$.

  **Conclusion.** Aucun réel $M$ ne majore la suite : l’implication est vraie.

  > **5. Démarche.** On additionne les inégalités.

  On suppose que $(u_n)$ et $(v_n)$ sont croissantes. Soit $n$ un entier naturel. Alors $u_{n+1} \geq u_n$ et $v_{n+1} \geq v_n$. On additionne ces deux inégalités :

  $$
  u_{n+1} + v_{n+1} \geq u_n + v_n.
  $$

  **Conclusion.** La suite $(u_n + v_n)$ est croissante : l’implication est vraie.

  > **6. Démarche.** Multiplier des inégalités entre nombres négatifs ne marche pas : on cherche un contre-exemple de ce côté.

  **Contre-exemple.** On considère $u_n = v_n = n - 5$. Ces suites sont arithmétiques de raison $1 > 0$, donc croissantes. Leur produit est $(n - 5)^2$ :

  - pour $n = 0$, il est égal à $25$ ;
  - pour $n = 1$, il est égal à $16$.

  Il diminue entre ces deux rangs : la suite $(u_n v_n)$ n’est pas croissante.

  **Conclusion.** L’implication est fausse.

  *Remarque :* on ne peut pas multiplier des inégalités membre à membre quand les nombres sont négatifs.

  > **7. Démarche.** On échange hypothèse et conclusion, puis on cherche un contre-exemple.

  **Étape 1 : réciproque.** « Si $(u_n v_n)$ est croissante, alors $(u_n)$ et $(v_n)$ sont croissantes. »

  **Étape 2 : contre-exemple.** On considère $u_n = v_n = -n$. Le produit est $n^2$, et la suite $(n^2)$ est croissante. Pourtant, $(u_n)$ est décroissante.

  **Conclusion.** La réciproque est fausse.

  > **8. Démarche.** La négation d’une implication « pour toute suite » est l’existence d’un contre-exemple.

  **Étape 1 : négation.** « Il existe une suite $(u_n)$ croissante, et un entier $n$ tel que $u_n < u_0$. »

  **Étape 2 : valeur de vérité.** L’implication 3 est vraie. Une proposition et sa négation ont des valeurs de vérité contraires.

  **Conclusion.** Cette négation est fausse.

  **À retenir.** Pour réfuter une implication, un seul contre-exemple suffit, mais il doit vérifier l’hypothèse et contredire la conclusion. Les suites $n - 5$, $-\dfrac{1}{n + 1}$ et $(-1)^n n$ sont de bons réflexes.
---
