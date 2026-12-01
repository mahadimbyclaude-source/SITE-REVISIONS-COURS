---
titre: La suite des sinus itérés
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - sinus-cosinus
  - suites
  - continuite
ordre: 4

enonce: |
  **Partie A. Une inégalité stricte.**

  1. Soit $g$ la fonction définie sur $\interfo{0}{+\infty}$ par $g(x) = x - \sin x$. Montrer que $g$ est strictement croissante sur $\interfo{0}{+\infty}$.
  2. En déduire que, pour tout réel $x > 0$, $\sin x < x$.

  **Partie B. Une suite définie par récurrence.** On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = \sin(u_n)$.

  3. Calculer $u_1$ et $u_2$ (valeurs arrondies à $10^{-4}$).
  4. Montrer par récurrence que, pour tout $n \in \N$, $0 < u_n \leq 1$.
  5. Montrer que la suite $(u_n)$ est décroissante.
  6. En déduire que $(u_n)$ converge vers un réel $\ell$, puis que $\ell = 0$.
  7. Écrire un programme Python qui affiche le plus petit entier $n$ tel que $u_n < 0,1$. On admet qu’il affiche $295$. Que peut-on dire de la vitesse de convergence ?

indices:
  - |
    $g'(x) = 1 - \cos x \geq 0$, et $g'$ ne s’annule qu’en des points isolés ($x = 2k\pi$) : cela suffit pour la stricte croissance. Ensuite, compare $g(x)$ à $g(0)$.
  - |
    Pour l’hérédité : si $0 < u_n \leq 1$, alors $u_n \in \interoo{0}{\pi}$, donc $\sin(u_n) > 0$ ; et la partie A donne $\sin(u_n) < u_n \leq 1$.
  - |
    Question 6 : une suite décroissante et minorée converge. La fonction $\sin$ est continue, donc la limite vérifie $\sin \ell = \ell$ ; utilise la partie A pour conclure.

correction: |
  **Partie A.**

  > **1. Démarche.** On étudie le signe de $g'$. Il est positif, mais s’annule en certains points : comme ces points sont isolés, la fonction reste strictement croissante.

  $g'(x) = 1 - \cos x \geq 0$, car $\cos x \leq 1$. De plus $g'(x) = 0 \iff \cos x = 1 \iff x = 2k\pi$ : la dérivée ne s’annule qu’en des points isolés. La fonction $g$ est donc strictement croissante sur $\interfo{0}{+\infty}$.

  > **2. Démarche.** Une fonction strictement croissante vérifie $g(x) > g(0)$ pour $x > 0$ : on traduit cette inégalité.

  Pour $x > 0$, $g(x) > g(0) = 0$, donc $x - \sin x > 0$, c’est-à-dire $\sin x < x$.

  **Partie B.**

  > **3. Démarche.** On applique la relation de récurrence à la calculatrice, **en radians**.

  $u_1 = \sin 1 \approx 0,8415$ et $u_2 = \sin(u_1) \approx 0,7456$.

  > **4. Démarche.** On rédige une récurrence. Pour l’hérédité, on utilise deux faits : le sinus est strictement positif sur $\interoo{0}{\pi}$, et $\sin x < x$ pour $x > 0$.

  **Initialisation.** $u_0 = 1$, donc $0 < u_0 \leq 1$.

  **Hérédité.** Supposons $0 < u_n \leq 1$ pour un entier $n$. Comme $1 < \pi$, on a $u_n \in \interoo{0}{\pi}$, donc $u_{n+1} = \sin(u_n) > 0$. De plus, d’après la partie A, $\sin(u_n) < u_n \leq 1$. Ainsi $0 < u_{n+1} \leq 1$.

  **Conclusion.** Pour tout $n \in \N$, $0 < u_n \leq 1$.

  > **5. Démarche.** On compare $u_{n+1}$ et $u_n$ : la partie A s’applique car $u_n > 0$.

  Pour tout $n$, $u_n > 0$, donc $u_{n+1} = \sin(u_n) < u_n$ : la suite $(u_n)$ est (strictement) décroissante.

  > **6. Démarche.** On applique le théorème de convergence monotone. Pour identifier la limite, on passe à la limite dans la relation $u_{n+1} = \sin(u_n)$, ce qui est permis car $\sin$ est continue (théorème du point fixe).

  La suite $(u_n)$ est décroissante et minorée par $0$ : elle converge vers un réel $\ell$, avec $0 \leq \ell \leq 1$ par passage à la limite dans les inégalités.

  Comme $\sin$ est continue en $\ell$, on a $\sin(u_n) \to \sin \ell$ ; or $\sin(u_n) = u_{n+1} \to \ell$. Par unicité de la limite, $\sin \ell = \ell$.

  Si on avait $\ell > 0$, la partie A donnerait $\sin \ell < \ell$, ce qui est impossible. Donc $\ell = 0$.

  > **7. Démarche.** On ne sait pas combien de termes calculer : on utilise une boucle `while`, qui applique la récurrence tant que le seuil n’est pas atteint.

  ```python
  from math import sin

  n = 0
  u = 1
  while u >= 0.1:
      u = sin(u)
      n = n + 1
  print(n)
  ```

  Il faut $295$ itérations pour passer sous $0,1$ : la suite converge vers $0$ très lentement. C’est logique, car pour $u_n$ proche de $0$, $\sin(u_n) \approx u_n$ : chaque étape ne fait presque pas diminuer le terme.

  **À retenir.** Pour une suite $u_{n+1} = f(u_n)$, on montre par récurrence qu’elle reste dans un intervalle, puis on étudie sa monotonie. Sa limite, si $f$ est continue, est une solution de $f(\ell) = \ell$ ; une inégalité comme $\sin x < x$ permet d’éliminer les candidats.
---
