---
titre: Trouver la limite avec le point fixe
type: application
notion: Continuité et suites
difficulte: Moyen
ordre: 11

enonce: |
  1. Soit $(u_n)$ la suite définie par $u_0 = 0$ et $u_{n+1} = 0,5u_n + 3$. On admet qu’elle converge. Déterminer sa limite.
  2. Soit $(v_n)$ la suite définie par $v_0 = 0$ et $v_{n+1} = \sqrt{v_n + 6}$. On admet qu’elle converge et que $v_n \geq 0$ pour tout $n$. Déterminer sa limite.
  3. Soit $(w_n)$ la suite définie par $w_0 = 2$ et $w_{n+1} = w_n^2$.
     1. Résoudre l’équation $x^2 = x$.
     2. Calculer $w_1$, $w_2$ et $w_3$.
     3. Montrer par récurrence que $w_n \geq 2 + 2n$ pour tout entier naturel $n$. Quelle est la limite de $(w_n)$ ?
     4. Quelle erreur commettrait-on en cherchant la limite de $(w_n)$ comme aux questions 1 et 2 ?

indices:
  - |
    Si $u_{n+1} = f(u_n)$, que la suite converge vers $\ell$ et que $f$ est continue en $\ell$, alors $f(\ell) = \ell$. Pour la question 2, élève au carré et n’oublie pas que $\ell \geq 0$.
  - |
    Question 3.c : pour l’hérédité, comme $w_n \geq 2$, on a $w_n^2 \geq 2w_n$, et $2w_n = w_n + w_n \geq w_n + 2$.

correction: |
  **1.** La fonction $f : x \mapsto 0,5x + 3$ est continue sur $\R$ (fonction affine). Si $(u_n)$ converge vers $\ell$, alors $\ell = f(\ell)$, soit $\ell = 0,5\ell + 3$, d’où $0,5\ell = 3$ et $\ell = 6$. La suite $(u_n)$ converge vers $6$.

  **2.** La fonction $g : x \mapsto \sqrt{x + 6}$ est continue sur $\interfo{-6}{+\infty}$. Notons $\ell$ la limite de $(v_n)$ : comme $v_n \geq 0$ pour tout $n$, on a $\ell \geq 0$, et $g$ est continue en $\ell$. Donc $\ell = \sqrt{\ell + 6}$.

  En élevant au carré : $\ell^2 = \ell + 6$, soit $\ell^2 - \ell - 6 = 0$, c’est-à-dire $(\ell - 3)(\ell + 2) = 0$. Donc $\ell = 3$ ou $\ell = -2$. Comme $\ell \geq 0$, la suite $(v_n)$ converge vers $3$.

  **3.a.** $x^2 = x \iff x(x - 1) = 0 \iff x = 0$ ou $x = 1$.

  **3.b.** $w_1 = 2^2 = 4$, $w_2 = 4^2 = 16$ et $w_3 = 16^2 = 256$.

  **3.c.** **Initialisation.** $w_0 = 2 \geq 2 + 2 \times 0$.

  **Hérédité.** Soit $n \in \N$ tel que $w_n \geq 2 + 2n$. En particulier $w_n \geq 2 > 0$, donc $w_{n+1} = w_n \times w_n \geq 2w_n = w_n + w_n \geq w_n + 2 \geq 2 + 2n + 2 = 2 + 2(n + 1)$.

  **Conclusion.** Pour tout $n \in \N$, $w_n \geq 2 + 2n$. Comme $\lim\limits_{n \to +\infty} (2 + 2n) = +\infty$, par comparaison $\lim\limits_{n \to +\infty} w_n = +\infty$.

  **3.d.** En résolvant $\ell^2 = \ell$, on trouverait $0$ ou $1$ comme « limite », alors que la suite tend vers $+\infty$. L’équation $f(\ell) = \ell$ ne donne les limites possibles que si l’on sait **déjà** que la suite converge, ce qui n’est pas le cas ici.
---
