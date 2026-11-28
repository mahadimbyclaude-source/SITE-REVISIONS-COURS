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
  **1.** On a une forme « $\infty - \infty$ ». Pour $n \geq 1$, on factorise par $n^2$ :

  $$
  u_n = n^2\left(1 - \frac{3}{n} + \frac{1}{n^2}\right).
  $$

  La parenthèse tend vers $1$ et $n^2$ tend vers $+\infty$. Par produit, $\lim\limits_{n \to +\infty} u_n = +\infty$.

  **2.** Le dénominateur ne s’annule pas : son discriminant vaut $1 - 12 = -11 < 0$. On a une forme « $\dfrac{\infty}{\infty}$ ». On factorise en haut et en bas par $n^2$ :

  $$
  v_n = \frac{n^2\left(2 + \frac{1}{n^2}\right)}{n^2\left(1 - \frac{1}{n} + \frac{3}{n^2}\right)} = \frac{2 + \frac{1}{n^2}}{1 - \frac{1}{n} + \frac{3}{n^2}}.
  $$

  Le numérateur tend vers $2$ et le dénominateur vers $1$. Par quotient, $\lim\limits_{n \to +\infty} v_n = 2$.

  **3.** On a une forme « $\dfrac{\infty}{\infty}$ ». On factorise le numérateur par $n$ et le dénominateur par $n^2$ :

  $$
  w_n = \frac{n\left(3 + \frac{1}{n}\right)}{n^2\left(1 + \frac{2}{n^2}\right)} = \frac{1}{n} \times \frac{3 + \frac{1}{n}}{1 + \frac{2}{n^2}}.
  $$

  Le premier facteur tend vers $0$ et le second vers $3$. Par produit, $\lim\limits_{n \to +\infty} w_n = 0$.

  **4.** On a une forme « $\dfrac{\infty}{\infty}$ ». On factorise le numérateur par $n^2$ et le dénominateur par $n$ :

  $$
  t_n = \frac{n^2\left(\frac{1}{n^2} - 4\right)}{n\left(2 + \frac{5}{n}\right)} = n \times \frac{\frac{1}{n^2} - 4}{2 + \frac{5}{n}}.
  $$

  Le premier facteur tend vers $+\infty$ et le second vers $\dfrac{-4}{2} = -2$. Par produit, $\lim\limits_{n \to +\infty} t_n = -\infty$.
---
