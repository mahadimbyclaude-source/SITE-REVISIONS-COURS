---
titre: Obtenir une limite infinie par comparaison
type: application
notion: Comparaison et encadrement
difficulte: Facile
ordre: 8

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout $n \in \N$.

  1. $u_n = n + (-1)^n$
  2. $v_n = -n^2 + \cos n$
  3. $w_n = \sqrt{n} - 2\cos n$

indices:
  - |
    Les termes $(-1)^n$ et $\cos n$ n’ont pas de limite, mais ils sont compris entre $-1$ et $1$. Minore ou majore chaque suite par une suite plus simple, puis utilise le théorème de comparaison.
  - |
    Par exemple, $(-1)^n \geq -1$ donne $u_n \geq n - 1$, et $n - 1$ tend vers $+\infty$.

correction: |
  **1.** Pour tout $n \in \N$, $(-1)^n \geq -1$, donc $u_n \geq n - 1$. Or $\lim\limits_{n \to +\infty} (n - 1) = +\infty$. D’après le théorème de comparaison, $\lim\limits_{n \to +\infty} u_n = +\infty$.

  **2.** Pour tout $n \in \N$, $\cos n \leq 1$, donc $v_n \leq -n^2 + 1$. Or $\lim\limits_{n \to +\infty} (-n^2 + 1) = -\infty$. D’après le théorème de comparaison, $\lim\limits_{n \to +\infty} v_n = -\infty$.

  **3.** Pour tout $n \in \N$, $\cos n \leq 1$, donc $-2\cos n \geq -2$ (on multiplie par $-2 < 0$, ce qui change le sens de l’inégalité). Ainsi $w_n \geq \sqrt{n} - 2$. Or $\lim\limits_{n \to +\infty} (\sqrt{n} - 2) = +\infty$. D’après le théorème de comparaison, $\lim\limits_{n \to +\infty} w_n = +\infty$.
---
