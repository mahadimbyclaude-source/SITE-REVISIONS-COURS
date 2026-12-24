---
titre: Terme général d’une suite géométrique
type: application
notion: Suites géométriques
difficulte: Facile
ordre: 9

enonce: |
  1. Soit $(u_n)$ la suite géométrique de premier terme $u_0 = 2$ et de raison $q = 3$. Exprimer $u_n$ en fonction de $n$ puis calculer $u_4$.
  2. Soit $(v_n)$ la suite géométrique de premier terme $v_0 = 12$ et de raison $q = \dfrac{1}{2}$. Calculer $v_3$.

indices:
  - |
    Pour passer d’un terme au suivant, on multiplie par la raison.
  - |
    Le terme général d’une suite géométrique est $u_n = u_0 \times q^n$.

correction: |
  > **1. Démarche.** Pour aller de $u_0$ à $u_n$, on multiplie $n$ fois par la raison. C’est la formule du cours : $u_n = u_0 \times q^n$.

  Avec $u_0 = 2$ et $q = 3$, pour tout $n \in \N$ :

  $$
  u_n = 2 \times 3^n.
  $$

  On remplace $n$ par $4$. La puissance est prioritaire sur la multiplication : on calcule d’abord $3^4 = 81$.

  $$
  u_4 = 2 \times 3^4 = 2 \times 81 = 162.
  $$

  **Conclusion.** $u_n = 2 \times 3^n$ et $u_4 = 162$.

  > **2. Démarche.** Même formule, avec $v_0 = 12$ et $q = \dfrac{1}{2}$. Pour élever une fraction au cube, on élève le numérateur et le dénominateur au cube.

  $$
  \begin{aligned}
  v_3 &= v_0 \times q^3 \\
  &= 12 \times \left(\frac{1}{2}\right)^3 \\
  &= 12 \times \frac{1}{8} \\
  &= \frac{12}{8} = \frac{3}{2}.
  \end{aligned}
  $$

  **Conclusion.** $v_3 = \dfrac{3}{2}$.

  *Vérification pas à pas :* $12 \to 6 \to 3 \to \dfrac{3}{2}$, en divisant par $2$ à chaque étape.

  **À retenir.** $2 \times 3^4$ n’est pas égal à $(2 \times 3)^4 = 6^4$ : la puissance ne porte que sur la raison. On met des parenthèses autour de $q$ quand c’est une fraction ou un nombre négatif.
---
