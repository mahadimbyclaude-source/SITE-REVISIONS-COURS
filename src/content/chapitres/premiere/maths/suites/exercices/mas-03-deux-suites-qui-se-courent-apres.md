---
titre: Deux suites qui se courent après
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - suites
ordre: 3
enonce: |
  On considère les suites $(u_n)$ et $(v_n)$ définies par $u_0 = 1$, $v_0 = 12$ et, pour tout $n \in \N$,

  $$
  u_{n+1} = \frac{u_n + 2v_n}{3}
  \qquad\text{et}\qquad
  v_{n+1} = \frac{u_n + 3v_n}{4}.
  $$

  1. Calculer $u_1$, $v_1$, $u_2$ et $v_2$.
  2. On pose, pour tout $n \in \N$, $w_n = v_n - u_n$. Montrer que $(w_n)$ est une suite géométrique, puis exprimer $w_n$ en fonction de $n$. En déduire que $u_n < v_n$ pour tout $n \in \N$.
  3. Montrer que la suite $(u_n)$ est croissante et que la suite $(v_n)$ est décroissante.
  4. Déterminer le réel $b$ tel que la suite $(t_n)$ définie par $t_n = 3u_n + b\,v_n$ soit constante.
  5. En déduire $u_n$ et $v_n$ en fonction de $n$.
  6. Vers quelle valeur $u_n$ et $v_n$ se rapprochent-elles quand $n$ devient grand ? Retrouver cette valeur à partir de la suite $(t_n)$, sans utiliser la question 5.
  7. Déterminer le plus petit entier $n$ tel que $v_n - u_n < 10^{-6}$.
indices:
  - |
    Piste générale : pour la question 2, calcule $w_{n+1} = v_{n+1} - u_{n+1}$ en mettant les deux fractions au même dénominateur $12$. Pour la question 3, étudie le signe de $u_{n+1} - u_n$ et de $v_{n+1} - v_n$ : ils s’expriment avec $w_n$.
  - |
    Plus précis : pour la question 4, une condition nécessaire est $t_1 = t_0$ ; elle donne une seule valeur de $b$. Vérifie ensuite que cette valeur donne $t_{n+1} = t_n$ pour tout $n$. Pour la question 5, résous le système formé par $v_n - u_n = w_n$ et $3u_n + b\,v_n = t_0$.
correction: |
  > **1. Démarche.** On applique les deux relations de récurrence en même temps : $u_{n+1}$ et $v_{n+1}$ se calculent tous les deux à partir de $u_n$ et $v_n$.

  $$
  u_1 = \frac{1 + 24}{3} = \frac{25}{3},
  \qquad
  v_1 = \frac{1 + 36}{4} = \frac{37}{4}.
  $$

  $$
  \begin{aligned}
  u_2 &= \frac{\frac{25}{3} + \frac{37}{2}}{3} \\
  &= \frac{\frac{161}{6}}{3} \\
  &= \frac{161}{18},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  v_2 &= \frac{\frac{25}{3} + \frac{111}{4}}{4} \\
  &= \frac{\frac{433}{12}}{4} \\
  &= \frac{433}{48}.
  \end{aligned}
  $$

  > **2. Démarche.** On exprime $w_{n+1}$ en fonction de $u_n$ et $v_n$, on réduit au même dénominateur, et on cherche à faire apparaître $w_n = v_n - u_n$.

  $$
  \begin{aligned}
  w_{n+1} &= \frac{u_n + 3v_n}{4} - \frac{u_n + 2v_n}{3} \\
  &= \frac{3u_n + 9v_n - 4u_n - 8v_n}{12} \\
  &= \frac{v_n - u_n}{12} \\
  &= \frac{1}{12} w_n.
  \end{aligned}
  $$

  La suite $(w_n)$ est géométrique de raison $\dfrac{1}{12}$ et de premier terme $w_0 = 12 - 1 = 11$, donc $w_n = 11\left(\dfrac{1}{12}\right)^n = \dfrac{11}{12^n}$.

  Pour tout $n$, $w_n > 0$, c’est-à-dire $u_n < v_n$.

  > **3. Démarche.** On étudie le signe de la différence de deux termes consécutifs, qui s’exprime ici avec $w_n$, dont on connaît le signe.

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \frac{u_n + 2v_n - 3u_n}{3} \\
  &= \frac{2(v_n - u_n)}{3} \\
  &= \frac{2}{3}w_n > 0,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  v_{n+1} - v_n &= \frac{u_n + 3v_n - 4v_n}{4} \\
  &= \frac{u_n - v_n}{4} \\
  &= -\frac{1}{4}w_n < 0.
  \end{aligned}
  $$

  La suite $(u_n)$ est strictement croissante et la suite $(v_n)$ est strictement décroissante.

  > **4. Démarche.** On procède en deux temps. D’abord, si $(t_n)$ est constante, alors $t_1 = t_0$ : cette condition **nécessaire** donne la seule valeur possible de $b$. Ensuite, on vérifie que cette valeur convient, en montrant que $t_{n+1} = t_n$ pour tout $n$.

  *Condition nécessaire.* $t_0 = 3 + 12b$ et $t_1 = 3 \times \dfrac{25}{3} + \dfrac{37}{4}b = 25 + \dfrac{37}{4}b$. Alors

  $$
  \begin{aligned}
  t_1 = t_0 &\iff 25 + \frac{37}{4}b = 3 + 12b \\
  &\iff 22 = \frac{11}{4}b \\
  &\iff b = 8.
  \end{aligned}
  $$

  *Vérification.* Avec $b = 8$, pour tout $n$ :

  $$
  \begin{aligned}
  t_{n+1} &= 3 \times \frac{u_n + 2v_n}{3} + 8 \times \frac{u_n + 3v_n}{4} \\
  &= u_n + 2v_n + 2u_n + 6v_n \\
  &= 3u_n + 8v_n \\
  &= t_n.
  \end{aligned}
  $$

  La suite $(t_n)$ est constante si et seulement si $b = 8$. Elle vaut alors $t_0 = 3 + 96 = 99$.

  > **5. Démarche.** Pour chaque $n$, on connaît deux relations entre $u_n$ et $v_n$ : $v_n - u_n = w_n$ et $3u_n + 8v_n = 99$. C’est un système de deux équations, d’inconnues $u_n$ et $v_n$ ; on le résout par substitution.

  **Étape 1 : résolution du système.** On isole $v_n$ dans la première équation, puis on le remplace dans la seconde :

  $$
  \begin{aligned}
  & \begin{cases} v_n - u_n = w_n \\ 3u_n + 8v_n = 99 \end{cases} \\
  \iff\ & \begin{cases} v_n = u_n + w_n \\ 3u_n + 8(u_n + w_n) = 99 \end{cases} \\
  \iff\ & \begin{cases} v_n = u_n + w_n \\ 11u_n = 99 - 8w_n \end{cases} \\
  \iff\ & \begin{cases} v_n = u_n + w_n \\ u_n = 9 - \dfrac{8}{11}w_n \end{cases}
  \end{aligned}
  $$

  **Étape 2 : remplacer $w_n$.** On a $w_n = \dfrac{11}{12^n}$, donc

  $$
  u_n = 9 - \frac{8}{11} \times \frac{11}{12^n} = 9 - \frac{8}{12^n},
  $$

  $$
  v_n = 9 - \frac{8}{12^n} + \frac{11}{12^n} = 9 + \frac{3}{12^n}.
  $$

  **Conclusion.** Pour tout $n$ :

  $$
  \begin{cases} u_n = 9 - \dfrac{8}{12^n} \\ v_n = 9 + \dfrac{3}{12^n} \end{cases}
  $$

  *Vérification :* $u_1 = 9 - \dfrac{8}{12} = \dfrac{25}{3}$ et $v_2 = 9 + \dfrac{3}{144} = \dfrac{433}{48}$.

  > **6. Démarche.** On lit la limite sur les formules explicites. Sans elles, on suppose que $u_n$ et $v_n$ se rapprochent d’une même valeur $\ell$ (car leur écart $w_n$ se rapproche de $0$), et on utilise que $3u_n + 8v_n$ vaut toujours $99$.

  Quand $n$ devient grand, $\dfrac{1}{12^n}$ se rapproche de $0$ : $u_n$ et $v_n$ se rapprochent toutes les deux de $9$ ($u_n$ par valeurs inférieures, $v_n$ par valeurs supérieures).

  Sans la question 5 : l’écart $w_n = \dfrac{11}{12^n}$ se rapproche de $0$, donc les deux suites se rapprochent d’une même valeur $\ell$. Comme $3u_n + 8v_n = 99$ pour tout $n$, on obtient $3\ell + 8\ell = 99$, soit $\ell = 9$.

  > **7. Démarche.** $v_n - u_n = w_n$ : on transforme l’inéquation en une condition sur $12^n$, puis on teste les puissances de $12$.

  $$
  \begin{aligned}
  & w_n < 10^{-6} \\
  \iff\ & \frac{11}{12^n} < 10^{-6} \\
  \iff\ & 12^n > 11 \times 10^6 = 11\,000\,000.
  \end{aligned}
  $$

  Or $12^6 = 2\,985\,984$ et $12^7 = 35\,831\,808$. Comme $12^n$ augmente avec $n$, le plus petit entier cherché est $n = 7$.

  **À retenir.** Avec deux suites définies l’une par l’autre, on cherche des combinaisons simples : leur **différence** est souvent géométrique, et une **combinaison** bien choisie est constante. Pour trouver un coefficient inconnu, une condition nécessaire sur les premiers termes donne le candidat, puis on vérifie qu’il convient pour tout $n$.
---
