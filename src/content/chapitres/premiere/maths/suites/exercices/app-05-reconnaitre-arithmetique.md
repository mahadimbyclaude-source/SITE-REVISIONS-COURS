---
titre: Reconnaître une suite arithmétique
type: application
notion: Suites arithmétiques
difficulte: Facile
ordre: 5

enonce: |
  Parmi les suites suivantes, dire lesquelles sont arithmétiques. Donner alors la raison et le premier terme.

  1. $u_n = 4n + 7$ pour tout $n \in \N$
  2. $v_n = n^2 + 1$ pour tout $n \in \N$
  3. $w_0 = 10$ et $w_{n+1} = w_n - 3$ pour tout $n \in \N$

indices:
  - |
    Calcule la différence entre deux termes consécutifs. Est-elle toujours la même ?
  - |
    Pour montrer qu’une suite n’est pas arithmétique, il suffit de trouver deux différences consécutives qui ne sont pas égales.

correction: |
  > **1. Démarche.** Une suite est arithmétique si la différence $u_{n+1} - u_n$ est la même pour tout $n$. Cette constante est la raison. On calcule donc cette différence.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= 4(n + 1) + 7 - (4n + 7) \\
  &= 4n + 4 + 7 - 4n - 7 \\
  &= 4.
  \end{aligned}
  $$

  La différence vaut toujours $4$ : elle ne dépend pas de $n$.

  **Conclusion.** $(u_n)$ est arithmétique, de raison $r = 4$ et de premier terme $u_0 = 4 \times 0 + 7 = 7$.

  > **2. Démarche.** Pour montrer qu’une suite n’est **pas** arithmétique, un contre-exemple suffit : on trouve deux différences qui ne sont pas égales.

  On calcule $v_0 = 0^2 + 1 = 1$, $v_1 = 1^2 + 1 = 2$ et $v_2 = 2^2 + 1 = 5$. Alors

  - $v_1 - v_0 = 2 - 1 = 1$ ;
  - $v_2 - v_1 = 5 - 2 = 3$.

  Ces deux différences sont différentes.

  **Conclusion.** $(v_n)$ n’est pas arithmétique.

  > **3. Démarche.** La relation de récurrence donne directement la différence entre deux termes consécutifs.

  Pour tout $n \in \N$, $w_{n+1} = w_n - 3$, donc $w_{n+1} - w_n = -3$ : la différence est constante.

  **Conclusion.** $(w_n)$ est arithmétique, de raison $r = -3$ et de premier terme $w_0 = 10$.

  **À retenir.** Pour **prouver** qu’une suite est arithmétique, il faut un calcul valable pour tout $n$ : vérifier trois ou quatre termes ne suffit pas. Pour prouver qu’elle ne l’est pas, trois termes suffisent.
---
