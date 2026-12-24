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
  > **1. Démarche.** On regarde la raison $q$ de la suite géométrique. Si $-1 < q < 1$, alors $q^n$ tend vers $0$.

  $-1 < 0{,}8 < 1$, donc $\lim\limits_{n \to +\infty} 0{,}8^n = 0$. Par produit avec $3$ :

  $$
  \lim_{n \to +\infty} u_n = 3 \times 0 = 0.
  $$

  > **2. Démarche.** Si $q > 1$, alors $q^n$ tend vers $+\infty$. On tient compte ensuite du signe du coefficient.

  $1{,}5 > 1$, donc $\lim\limits_{n \to +\infty} 1{,}5^n = +\infty$. Par produit avec $-2 < 0$ :

  $$
  \lim_{n \to +\infty} v_n = -\infty.
  $$

  > **3. Démarche.** On cherche la limite de $\left(\dfrac{1}{3}\right)^n$, puis on conclut par somme.

  $-1 < \dfrac{1}{3} < 1$, donc $\lim\limits_{n \to +\infty} \left(\dfrac{1}{3}\right)^n = 0$. Par somme :

  $$
  \lim_{n \to +\infty} w_n = 5 - 0 = 5.
  $$

  > **4. Démarche.** Le numérateur et le dénominateur tendent vers $+\infty$ : c’est une forme indéterminée. On sépare la fraction en deux, avec $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$.

  **Étape 1 : on sépare.**

  $$
  \begin{aligned}
  t_n &= \frac{2^n}{4^n} + \frac{3^n}{4^n} \\
  &= \left(\frac{2}{4}\right)^n + \left(\frac{3}{4}\right)^n \\
  &= \left(\frac{1}{2}\right)^n + \left(\frac{3}{4}\right)^n.
  \end{aligned}
  $$

  **Étape 2 : limites.** $\dfrac{1}{2}$ et $\dfrac{3}{4}$ sont strictement compris entre $-1$ et $1$ : les deux termes tendent vers $0$.

  **Conclusion.** Par somme, $\lim\limits_{n \to +\infty} t_n = 0$.

  > **5. Démarche.** La raison est $-2$, inférieure à $-1$ : dans ce cas, la suite géométrique n’a pas de limite.

  Les premiers termes sont $1$ ; $-2$ ; $4$ ; $-8$ ; $16$ ; $-32$… Ils changent de signe à chaque rang et leur valeur absolue devient de plus en plus grande : ils ne se rapprochent d’aucun nombre, et ne tendent ni vers $+\infty$, ni vers $-\infty$.

  **Conclusion.** La suite $(s_n)$ n’a pas de limite.

  **À retenir.** Tout dépend de $q$ : $q^n$ tend vers $0$ si $-1 < q < 1$, vers $1$ si $q = 1$, vers $+\infty$ si $q > 1$, et n’a pas de limite si $q \leq -1$.
---
