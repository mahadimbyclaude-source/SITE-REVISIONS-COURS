---
titre: Limites de suites géométriques
type: application
notion: Suites géométriques
difficulte: Facile
ordre: 10

enonce: |
  Déterminer, si elle existe, la limite de chacune des suites suivantes, définies pour tout $n \in \N$.

  1. $u_n = 3 \times 0,8^n$
  2. $v_n = -2 \times 1,5^n$
  3. $w_n = 5 - \left(\dfrac{1}{3}\right)^n$
  4. $t_n = \dfrac{2^n + 3^n}{4^n}$
  5. $s_n = (-2)^n$

indices:
  - |
    Repère dans chaque cas une suite de la forme $q^n$, et compare la raison $q$ à $-1$ et à $1$.
  - |
    Pour $t_n$, sépare la fraction en deux : $\dfrac{2^n}{4^n} = \left(\dfrac{2}{4}\right)^n = \left(\dfrac{1}{2}\right)^n$, et de même pour $\dfrac{3^n}{4^n}$.

correction: |
  **1.** Comme $-1 < 0,8 < 1$, $\lim\limits_{n \to +\infty} 0,8^n = 0$. Par produit, $\lim\limits_{n \to +\infty} u_n = 3 \times 0 = 0$.

  **2.** Comme $1,5 > 1$, $\lim\limits_{n \to +\infty} 1,5^n = +\infty$. Par produit avec $-2 < 0$, $\lim\limits_{n \to +\infty} v_n = -\infty$.

  **3.** Comme $-1 < \dfrac{1}{3} < 1$, $\lim\limits_{n \to +\infty} \left(\dfrac{1}{3}\right)^n = 0$. Par somme, $\lim\limits_{n \to +\infty} w_n = 5$.

  **4.** Pour tout $n \in \N$ :

  $$
  t_n = \frac{2^n}{4^n} + \frac{3^n}{4^n} = \left(\frac{1}{2}\right)^n + \left(\frac{3}{4}\right)^n.
  $$

  Les deux raisons $\dfrac{1}{2}$ et $\dfrac{3}{4}$ sont comprises strictement entre $-1$ et $1$, donc les deux termes tendent vers $0$. Par somme, $\lim\limits_{n \to +\infty} t_n = 0$.

  **5.** La raison vaut $q = -2 \leq -1$ : la suite $(s_n)$ n’a pas de limite. Ses termes $1$, $-2$, $4$, $-8$, $16$, … changent de signe à chaque rang, tout en devenant de plus en plus grands en valeur absolue.
---
