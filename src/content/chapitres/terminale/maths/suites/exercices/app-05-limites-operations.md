---
titre: Calculer des limites avec les opérations
type: application
notion: Limites et opérations
difficulte: Facile
ordre: 5

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$.

  1. $u_n = 3 + \dfrac{1}{n}$
  2. $v_n = n^2 + \sqrt{n}$
  3. $w_n = \left(2 - \dfrac{1}{n}\right)(n + 1)$
  4. $t_n = \dfrac{5}{n^2 + 1}$
  5. $s_n = -4n^3 + \dfrac{2}{n}$

indices:
  - |
    Aucune de ces suites ne donne de forme indéterminée : utilise les limites de référence et les tableaux d’opérations (somme, produit, quotient).
  - |
    Par exemple, pour $w_n$ : le premier facteur tend vers $2$ et le second vers $+\infty$. Un produit « $2 \times (+\infty)$ » donne $+\infty$.

correction: |
  > **1. Démarche.** On repère les limites de référence, puis on applique les règles sur les sommes, produits et quotients.

  $\lim\limits_{n \to +\infty} \dfrac{1}{n} = 0$. Par somme :

  $$
  \lim_{n \to +\infty} u_n = 3 + 0 = 3.
  $$

  > **2. Démarche.** C’est la somme de deux suites qui tendent vers $+\infty$ : il n’y a pas d’indétermination.

  $\lim\limits_{n \to +\infty} n^2 = +\infty$ et $\lim\limits_{n \to +\infty} \sqrt{n} = +\infty$. Par somme :

  $$
  \lim_{n \to +\infty} v_n = +\infty.
  $$

  > **3. Démarche.** C’est un produit : on cherche la limite de chaque facteur, puis on applique la règle des signes.

  - $\lim\limits_{n \to +\infty} \left(2 - \dfrac{1}{n}\right) = 2 - 0 = 2$, qui est strictement positif ;
  - $\lim\limits_{n \to +\infty} (n + 1) = +\infty$.

  Par produit :

  $$
  \lim_{n \to +\infty} w_n = +\infty.
  $$

  > **4. Démarche.** Le numérateur est constant et le dénominateur devient très grand : le quotient se rapproche de $0$.

  $\lim\limits_{n \to +\infty} (n^2 + 1) = +\infty$. Par quotient :

  $$
  \lim_{n \to +\infty} t_n = 0.
  $$

  > **5. Démarche.** On traite séparément les deux termes, puis on conclut par somme.

  - $\lim\limits_{n \to +\infty} n^3 = +\infty$, et on multiplie par $-4 < 0$ : $\lim\limits_{n \to +\infty} (-4n^3) = -\infty$ ;
  - $\lim\limits_{n \to +\infty} \dfrac{2}{n} = 0$.

  Par somme :

  $$
  \lim_{n \to +\infty} s_n = -\infty.
  $$

  **Conclusion.** Les limites sont, dans l’ordre : $3$ ; $+\infty$ ; $+\infty$ ; $0$ ; $-\infty$.

  **À retenir.** On rédige toujours en deux temps : limite de chaque morceau, puis « par somme », « par produit » ou « par quotient ». On n’écrit jamais $+\infty$ dans un calcul comme s’il s’agissait d’un nombre.
---
