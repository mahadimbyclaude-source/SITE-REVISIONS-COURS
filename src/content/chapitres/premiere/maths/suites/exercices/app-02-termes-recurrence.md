---
titre: Calculer des termes avec une récurrence
type: application
notion: Calculer des termes
difficulte: Facile
ordre: 2

enonce: |
  1. Soit $(u_n)$ définie par $u_0 = 3$ et $u_{n+1} = 2u_n - 5$. Calculer $u_1$, $u_2$ et $u_3$.
  2. Soit $(v_n)$ définie par $v_0 = 1$ et $v_{n+1} = \dfrac{1}{1 + v_n}$. Calculer $v_1$, $v_2$ et $v_3$.

indices:
  - |
    On calcule les termes un par un, chaque terme sert à calculer le suivant.
  - |
    $u_1 = 2u_0 - 5$, puis $u_2 = 2u_1 - 5$, etc. Pour la deuxième suite, garde des fractions.

correction: |
  > **1. Démarche.** La suite est définie par **récurrence** : chaque terme se calcule à partir du terme précédent. On part de $u_0$ et on avance d’un rang à la fois, sans pouvoir sauter d’étape.

  La relation $u_{n+1} = 2u_n - 5$ se lit : « pour obtenir le terme suivant, on double le terme actuel et on enlève $5$ ».

  - Avec $n = 0$ : $u_1 = 2u_0 - 5 = 2 \times 3 - 5 = 6 - 5 = 1$.
  - Avec $n = 1$ : $u_2 = 2u_1 - 5 = 2 \times 1 - 5 = 2 - 5 = -3$.
  - Avec $n = 2$ : $u_3 = 2u_2 - 5 = 2 \times (-3) - 5 = -6 - 5 = -11$.

  **Conclusion.** $u_1 = 1$, $u_2 = -3$ et $u_3 = -11$.

  > **2. Démarche.** Même principe. À chaque étape, on calcule d’abord le dénominateur $1 + v_n$, puis on prend l’inverse de la fraction obtenue.

  Avec $n = 0$ :

  $$
  v_1 = \frac{1}{1 + v_0} = \frac{1}{1 + 1} = \frac{1}{2}.
  $$

  Avec $n = 1$, on a $1 + v_1 = 1 + \dfrac{1}{2} = \dfrac{3}{2}$, donc

  $$
  v_2 = \frac{1}{1 + v_1} = \frac{1}{\frac{3}{2}} = \frac{2}{3}.
  $$

  Avec $n = 2$, on a $1 + v_2 = 1 + \dfrac{2}{3} = \dfrac{5}{3}$, donc

  $$
  v_3 = \frac{1}{1 + v_2} = \frac{1}{\frac{5}{3}} = \frac{3}{5}.
  $$

  **Conclusion.** $v_1 = \dfrac{1}{2}$, $v_2 = \dfrac{2}{3}$ et $v_3 = \dfrac{3}{5}$.

  **À retenir.** Ne pas confondre $u_{n+1}$ (le terme suivant) et $u_n + 1$ (le terme actuel, plus $1$). Avec une récurrence, on garde les fractions exactes : arrondir à chaque étape fausserait la suite des calculs.
---
