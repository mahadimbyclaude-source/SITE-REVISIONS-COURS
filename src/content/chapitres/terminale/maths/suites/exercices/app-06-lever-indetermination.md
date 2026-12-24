---
titre: Lever une indétermination en factorisant
type: application
notion: Limites et opérations
difficulte: Moyen
ordre: 6

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$.

  1. $u_n = n^2 - 3n + 1$
  2. $v_n = \dfrac{2n^2 + 1}{n^2 - n + 3}$
  3. $w_n = \dfrac{3n + 1}{n^2 + 2}$
  4. $t_n = \dfrac{1 - 4n^2}{2n + 5}$

indices:
  - |
    Chaque suite donne une forme indéterminée (« $\infty - \infty$ » ou « $\dfrac{\infty}{\infty}$ »). Factorise par le terme de plus haut degré.
  - |
    Pour un quotient, factorise séparément le numérateur et le dénominateur, puis simplifie la puissance de $n$ commune. Par exemple, $\dfrac{3n + 1}{n^2 + 2} = \dfrac{1}{n} \times \dfrac{3 + \frac{1}{n}}{1 + \frac{2}{n^2}}$.

correction: |
  > **1. Démarche.** $n^2$ tend vers $+\infty$ et $-3n$ vers $-\infty$ : c’est une forme indéterminée « $\infty - \infty$ ». On factorise par le terme qui grandit le plus vite, $n^2$.

  **Étape 1 : factorisation.** Pour tout $n \geq 1$ :

  $$
  \begin{aligned}
  u_n &= n^2\left(1 - \frac{3n}{n^2} + \frac{1}{n^2}\right) \\
  &= n^2\left(1 - \frac{3}{n} + \frac{1}{n^2}\right).
  \end{aligned}
  $$

  **Étape 2 : limites.** $\dfrac{3}{n}$ et $\dfrac{1}{n^2}$ tendent vers $0$, donc la parenthèse tend vers $1$. De plus, $n^2$ tend vers $+\infty$.

  **Conclusion.** Par produit, $\lim\limits_{n \to +\infty} u_n = +\infty$.

  > **2. Démarche.** Le numérateur et le dénominateur tendent vers $+\infty$ : c’est une forme « $\dfrac{\infty}{\infty}$ ». On factorise **en haut et en bas** par la plus grande puissance de $n$, puis on simplifie.

  **Étape 1 : la suite est bien définie.** Le trinôme $n^2 - n + 3$ a pour discriminant $1 - 12 = -11 < 0$ : il ne s’annule jamais.

  **Étape 2 : factorisation par $n^2$.**

  $$
  \begin{aligned}
  v_n &= \frac{n^2\left(2 + \frac{1}{n^2}\right)}{n^2\left(1 - \frac{1}{n} + \frac{3}{n^2}\right)} \\
  &= \frac{2 + \frac{1}{n^2}}{1 - \frac{1}{n} + \frac{3}{n^2}}.
  \end{aligned}
  $$

  **Étape 3 : limites.** Le numérateur tend vers $2$ et le dénominateur vers $1$.

  **Conclusion.** Par quotient, $\lim\limits_{n \to +\infty} v_n = \dfrac{2}{1} = 2$.

  > **3. Démarche.** Encore une forme « $\dfrac{\infty}{\infty}$ ». Les plus grandes puissances sont différentes : $n$ en haut, $n^2$ en bas.

  **Étape 1 : factorisation.**

  $$
  \begin{aligned}
  w_n &= \frac{n\left(3 + \frac{1}{n}\right)}{n^2\left(1 + \frac{2}{n^2}\right)} \\
  &= \frac{1}{n} \times \frac{3 + \frac{1}{n}}{1 + \frac{2}{n^2}}.
  \end{aligned}
  $$

  **Étape 2 : limites.** $\dfrac{1}{n}$ tend vers $0$ et le second facteur tend vers $\dfrac{3}{1} = 3$.

  **Conclusion.** Par produit, $\lim\limits_{n \to +\infty} w_n = 0 \times 3 = 0$.

  > **4. Démarche.** Même méthode : $n^2$ en haut, $n$ en bas. Attention au signe du coefficient $-4$.

  **Étape 1 : factorisation.**

  $$
  \begin{aligned}
  t_n &= \frac{n^2\left(\frac{1}{n^2} - 4\right)}{n\left(2 + \frac{5}{n}\right)} \\
  &= n \times \frac{\frac{1}{n^2} - 4}{2 + \frac{5}{n}}.
  \end{aligned}
  $$

  **Étape 2 : limites.** $n$ tend vers $+\infty$, et le second facteur tend vers $\dfrac{-4}{2} = -2 < 0$.

  **Conclusion.** Par produit, $\lim\limits_{n \to +\infty} t_n = -\infty$.

  **À retenir.** On commence toujours par nommer la forme indéterminée, puis on factorise par le terme dominant. À la fin, on peut contrôler avec la règle : même degré, on trouve le quotient des coefficients dominants ; degré plus grand en bas, on trouve $0$ ; degré plus grand en haut, on trouve $+\infty$ ou $-\infty$.
---
