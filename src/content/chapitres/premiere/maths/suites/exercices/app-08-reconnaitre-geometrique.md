---
titre: Reconnaître une suite géométrique
type: application
notion: Suites géométriques
difficulte: Facile
ordre: 8

enonce: |
  Parmi les suites suivantes, dire lesquelles sont géométriques. Donner alors la raison et le premier terme.

  1. $u_n = 5 \times 3^n$ pour tout $n \in \N$
  2. $v_0 = 8$ et $v_{n+1} = \dfrac{1}{2}\,v_n$ pour tout $n \in \N$
  3. $w_n = 2^n + 1$ pour tout $n \in \N$

indices:
  - |
    Pour passer d’un terme au suivant, multiplie-t-on toujours par le même nombre ?
  - |
    Pour la première suite, calcule $\dfrac{u_{n+1}}{u_n}$. Pour la troisième, calcule $w_0$, $w_1$, $w_2$ et compare $\dfrac{w_1}{w_0}$ et $\dfrac{w_2}{w_1}$.

correction: |
  > **1. Démarche.** Une suite est géométrique si l’on passe d’un terme au suivant en **multipliant** toujours par le même nombre $q$. On exprime donc $u_{n+1}$ en fonction de $u_n$.

  Pour tout $n \in \N$, comme $3^{n+1} = 3^n \times 3$ :

  $$
  u_{n+1} = 5 \times 3^{n+1} = 5 \times 3^n \times 3 = 3u_n.
  $$

  On a bien une relation de la forme $u_{n+1} = q \times u_n$, avec $q = 3$ qui ne dépend pas de $n$.

  **Conclusion.** $(u_n)$ est géométrique, de raison $3$ et de premier terme $u_0 = 5 \times 3^0 = 5 \times 1 = 5$.

  > **2. Démarche.** La relation de récurrence est déjà de la forme $v_{n+1} = q \times v_n$ : il suffit de lire $q$.

  $v_{n+1} = \dfrac{1}{2}\,v_n$ pour tout $n \in \N$.

  **Conclusion.** $(v_n)$ est géométrique, de raison $\dfrac{1}{2}$ et de premier terme $v_0 = 8$.

  > **3. Démarche.** Le « $+1$ » laisse penser que la suite n’est pas géométrique. Pour le prouver, on calcule trois termes et on compare les quotients.

  On calcule $w_0 = 2^0 + 1 = 2$, $w_1 = 2^1 + 1 = 3$ et $w_2 = 2^2 + 1 = 5$. Alors

  $$
  \frac{w_1}{w_0} = \frac{3}{2} = 1{,}5,
  $$

  $$
  \frac{w_2}{w_1} = \frac{5}{3} \approx 1{,}67.
  $$

  Ces quotients sont différents : on ne multiplie pas toujours par le même nombre.

  **Conclusion.** $(w_n)$ n’est pas géométrique.

  **À retenir.** Arithmétique : on **ajoute** toujours le même nombre. Géométrique : on **multiplie** toujours par le même nombre. Une suite de la forme $a \times q^n$ est géométrique ; dès que l’on ajoute une constante non nulle, elle ne l’est plus (sauf si $q = 1$).
---
