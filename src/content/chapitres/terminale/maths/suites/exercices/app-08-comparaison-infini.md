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
  > **1. Démarche.** $(-1)^n$ n’a pas de limite : on ne peut pas utiliser les règles sur les sommes. Mais ce terme est borné : on **minore** $u_n$ par une suite plus simple qui tend vers $+\infty$.

  **Étape 1 : minoration.** Pour tout $n \in \N$, $(-1)^n$ vaut $1$ ou $-1$, donc $(-1)^n \geq -1$. On ajoute $n$ :

  $$
  u_n \geq n - 1.
  $$

  **Étape 2 : limite de la suite plus simple.** $\lim\limits_{n \to +\infty} (n - 1) = +\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{n \to +\infty} u_n = +\infty$.

  > **2. Démarche.** Le terme dominant est $-n^2$ : on s’attend à $-\infty$. On **majore** donc $v_n$ par une suite qui tend vers $-\infty$.

  **Étape 1 : majoration.** Pour tout $n \in \N$, $\cos n \leq 1$. On ajoute $-n^2$ :

  $$
  v_n \leq -n^2 + 1.
  $$

  **Étape 2 : limite.** $\lim\limits_{n \to +\infty} (-n^2 + 1) = -\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{n \to +\infty} v_n = -\infty$.

  > **3. Démarche.** On s’attend à $+\infty$ à cause de $\sqrt{n}$ : on minore $w_n$. Attention au signe quand on multiplie par $-2$.

  **Étape 1 : minoration.** Pour tout $n \in \N$, $\cos n \leq 1$. On multiplie par $-2 < 0$, ce qui change le sens : $-2\cos n \geq -2$. On ajoute $\sqrt{n}$ :

  $$
  w_n \geq \sqrt{n} - 2.
  $$

  **Étape 2 : limite.** $\lim\limits_{n \to +\infty} \left(\sqrt{n} - 2\right) = +\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{n \to +\infty} w_n = +\infty$.

  **À retenir.** Pour montrer une limite $+\infty$, on **minore** ; pour montrer une limite $-\infty$, on **majore**. Une seule inégalité suffit, contrairement au théorème des gendarmes.
---
