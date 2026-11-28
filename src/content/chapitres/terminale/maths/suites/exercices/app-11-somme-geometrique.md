---
titre: Limite d’une somme de termes géométriques
type: application
notion: Suites géométriques
difficulte: Moyen
ordre: 11

enonce: |
  Pour tout $n \in \N$, on pose :

  $$
  S_n = 1 + \frac{1}{3} + \frac{1}{3^2} + \cdots + \frac{1}{3^n}
  \qquad\text{et}\qquad
  T_n = 1 + 3 + 3^2 + \cdots + 3^n.
  $$

  1. Exprimer $S_n$ en fonction de $n$, puis déterminer la limite de $(S_n)$.
  2. Exprimer $T_n$ en fonction de $n$, puis déterminer la limite de $(T_n)$.

indices:
  - |
    Utilise la formule vue en Première : pour tout réel $q \neq 1$, $1 + q + q^2 + \cdots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.
  - |
    Pour $S_n$, la raison est $q = \dfrac{1}{3}$ et on trouve $S_n = \dfrac{3}{2}\left(1 - \left(\dfrac{1}{3}\right)^{n+1}\right)$.

correction: |
  **1.** $S_n$ est la somme des $n + 1$ premiers termes de la suite géométrique de premier terme $1$ et de raison $q = \dfrac{1}{3} \neq 1$ :

  $$
  S_n = \frac{1 - \left(\frac{1}{3}\right)^{n+1}}{1 - \frac{1}{3}} = \frac{3}{2}\left(1 - \left(\frac{1}{3}\right)^{n+1}\right).
  $$

  Comme $-1 < \dfrac{1}{3} < 1$, $\left(\dfrac{1}{3}\right)^{n+1}$ tend vers $0$. Donc $\lim\limits_{n \to +\infty} S_n = \dfrac{3}{2}$.

  **2.** $T_n$ est la somme des $n + 1$ premiers termes de la suite géométrique de premier terme $1$ et de raison $3 \neq 1$ :

  $$
  T_n = \frac{1 - 3^{n+1}}{1 - 3} = \frac{3^{n+1} - 1}{2}.
  $$

  Comme $3 > 1$, $3^{n+1}$ tend vers $+\infty$. Par somme et produit, $\lim\limits_{n \to +\infty} T_n = +\infty$.
---
