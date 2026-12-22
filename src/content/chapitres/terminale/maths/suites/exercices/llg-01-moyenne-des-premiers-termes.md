---
titre: La moyenne finit toujours par suivre
type: llg
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - suites
ordre: 1
enonce: |
  Soit $(u_n)$ une suite définie pour $n \geq 1$. On note $v_n$ la moyenne de ses $n$ premiers termes :

  $$
  v_n = \frac{u_1 + u_2 + \cdots + u_n}{n}.
  $$

  On rappelle que $(u_n)$ tend vers $0$ si et seulement si, pour tout réel $\varepsilon > 0$, il existe un rang $N$ tel que $|u_n| \leq \varepsilon$ pour tout $n \geq N$.

  1. On suppose que $(u_n)$ tend vers $0$. Soit $\varepsilon > 0$. Montrer qu’il existe un entier $N$ et un réel $K$ tels que, pour tout $n \geq N$, $|v_n| \leq \dfrac{K}{n} + \dfrac{\varepsilon}{2}$. En déduire que $(v_n)$ tend vers $0$.
  2. En déduire que, si $(u_n)$ converge vers un réel $\ell$, alors $(v_n)$ converge aussi vers $\ell$.
  3. La réciproque est-elle vraie ?
  4. On suppose que $(u_n)$ est croissante et que $(v_n)$ converge vers un réel $\ell$. Montrer que $(u_n)$ converge vers $\ell$.
  5. **Application.** Soit $(a_n)$ la suite définie par $a_1 = \dfrac{1}{2}$ et, pour tout $n \geq 1$, $a_{n+1} = a_n(1 - a_n)$. Montrer que $(a_n)$ tend vers $0$, puis déterminer la limite de $n\,a_n$.
indices:
  - |
    Piste générale : pour 1, coupe la somme en deux : les premiers termes, peut-être grands mais en nombre fixe, et les suivants, tous petits. Pour 4, cherche une inégalité entre $u_n$, $v_n$ et $v_{2n}$.
  - |
    Plus précis : pour 4, dans $2n\,v_{2n}$, les $n$ derniers termes sont tous supérieurs ou égaux à $u_n$. Pour 5, étudie $\dfrac{1}{a_{n+1}} - \dfrac{1}{a_n}$, puis applique la question 2 à la suite de ces différences.
correction: |
  > **1. Démarche.** À partir d’un certain rang $N$, tous les termes sont petits. Les termes d’avant ne le sont peut-être pas, mais leur somme est un nombre fixe, que la division par $n$ finit par écraser.

  Comme $\dfrac{\varepsilon}{2} > 0$ et que $(u_n)$ tend vers $0$, il existe un entier $N \geq 1$ tel que $|u_n| \leq \dfrac{\varepsilon}{2}$ pour tout $n \geq N$. On pose $K = |u_1| + |u_2| + \cdots + |u_N|$, qui ne dépend pas de $n$. Pour tout $n \geq N$, l’inégalité triangulaire donne

  $$
  \begin{aligned}
  |v_n| &\leq \frac{|u_1| + \cdots + |u_N|}{n} + \frac{|u_{N+1}| + \cdots + |u_n|}{n} \\
  &\leq \frac{K}{n} + \frac{n - N}{n} \times \frac{\varepsilon}{2} \leq \frac{K}{n} + \frac{\varepsilon}{2}.
  \end{aligned}
  $$

  De plus, $\dfrac{K}{n}$ tend vers $0$ : il existe un rang $N'$ tel que $\dfrac{K}{n} \leq \dfrac{\varepsilon}{2}$ pour tout $n \geq N'$. Pour tout $n$ supérieur ou égal à la fois à $N$ et à $N'$, on a donc $|v_n| \leq \varepsilon$.

  On a trouvé un tel rang pour n’importe quel $\varepsilon > 0$ : la suite $(v_n)$ tend vers $0$.

  > **2. Démarche.** On se ramène à une limite nulle en retranchant $\ell$ à tous les termes.

  Soit $w_n = u_n - \ell$. Cette suite tend vers $0$. La moyenne de ses $n$ premiers termes est

  $$
  \frac{(u_1 - \ell) + \cdots + (u_n - \ell)}{n} = v_n - \ell.
  $$

  D’après la question 1, $v_n - \ell$ tend vers $0$, donc $(v_n)$ converge vers $\ell$.

  > **3. Démarche.** On cherche une suite qui oscille : les oscillations se compensent dans la moyenne.

  Non. Soit $u_n = (-1)^n$. La somme $u_1 + \cdots + u_n$ vaut $-1$ si $n$ est impair et $0$ si $n$ est pair, donc $|v_n| \leq \dfrac{1}{n}$ et $(v_n)$ tend vers $0$ d’après le théorème des gendarmes. Pourtant $(u_n)$ n’a pas de limite.

  > **4. Démarche.** Une suite croissante converge dès qu’elle est majorée. On cherche donc à majorer $u_n$ avec les moyennes, qui, elles, convergent.

  Pour tout $n \geq 1$, comme $(u_n)$ est croissante, les termes $u_{n+1}$, …, $u_{2n}$ sont tous supérieurs ou égaux à $u_n$. Donc

  $$
  2n\,v_{2n} = (u_1 + \cdots + u_n) + (u_{n+1} + \cdots + u_{2n}) \geq n\,v_n + n\,u_n.
  $$

  En divisant par $n > 0$ : $u_n \leq 2v_{2n} - v_n$. Or $2v_{2n} - v_n$ converge vers $2\ell - \ell = \ell$, donc cette suite est majorée, et $(u_n)$ aussi. Croissante et majorée, $(u_n)$ converge vers un réel $\ell'$. D’après la question 2, $(v_n)$ converge alors vers $\ell'$. Par unicité de la limite, $\ell' = \ell$.

  > **5. Démarche.** Pour la première limite, on utilise la convergence monotone. Pour la seconde, on passe à l’inverse : si $n\,a_n$ a une limite, $\dfrac{1}{a_n}$ augmente à peu près de la même quantité à chaque rang.

  **Limite de $(a_n)$.** On montre par récurrence que $0 < a_n < 1$ pour tout $n \geq 1$. C’est vrai pour $n = 1$. Si $0 < a_n < 1$, alors $0 < 1 - a_n < 1$, donc $a_{n+1} = a_n(1 - a_n)$ est le produit de deux nombres de $\interoo{0}{1}$ : il appartient aussi à $\interoo{0}{1}$.

  De plus $a_{n+1} - a_n = -a_n^2 < 0$ : la suite est décroissante. Minorée par $0$, elle converge vers un réel $\ell$. En passant à la limite dans la relation de récurrence, $\ell = \ell(1 - \ell)$, donc $\ell^2 = 0$ et $\ell = 0$.

  **Limite de $n\,a_n$.** Pour tout $k \geq 1$, on pose

  $$
  u_k = \frac{1}{a_{k+1}} - \frac{1}{a_k} = \frac{1}{a_k(1 - a_k)} - \frac{1}{a_k} = \frac{1 - (1 - a_k)}{a_k(1 - a_k)} = \frac{1}{1 - a_k}.
  $$

  Comme $a_k$ tend vers $0$, la suite $(u_k)$ converge vers $1$. D’après la question 2, sa moyenne aussi. Or la somme est télescopique :

  $$
  v_n = \frac{u_1 + \cdots + u_n}{n} = \frac{1}{n}\left(\frac{1}{a_{n+1}} - \frac{1}{a_1}\right) = \frac{1}{n\,a_{n+1}} - \frac{2}{n}.
  $$

  Donc $\dfrac{1}{n\,a_{n+1}} = v_n + \dfrac{2}{n}$ tend vers $1$, et $n\,a_{n+1}$ tend vers $1$. Enfin

  $$
  (n + 1)\,a_{n+1} = n\,a_{n+1} + a_{n+1}
  $$

  tend vers $1 + 0 = 1$. On conclut que $\lim\limits_{n \to +\infty} n\,a_n = 1$ : pour $n$ grand, $a_n$ est proche de $\dfrac{1}{n}$.

  **À retenir.** Pour démontrer une limite avec $\varepsilon$, on partage l’erreur en deux morceaux et on rend chacun plus petit que $\dfrac{\varepsilon}{2}$. Ce résultat sur les moyennes permet de passer du comportement des différences $x_{n+1} - x_n$ à celui de $\dfrac{x_n}{n}$.
---
