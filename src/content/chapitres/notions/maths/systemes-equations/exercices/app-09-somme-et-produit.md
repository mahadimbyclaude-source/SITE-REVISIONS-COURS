---
titre: Somme et produit
type: application
notion: Systèmes non linéaires
difficulte: Moyen
ordre: 9

enonce: |
  1. Résoudre le système $\begin{cases} x + y = 10 \\ xy = 21 \end{cases}$.
  2. Un rectangle a un périmètre de $34$ cm et une aire de $60$ cm². Quelles sont ses dimensions ?
  3. Existe-t-il deux réels dont la somme vaut $2$ et le produit $5$ ?

indices:
  - |
    Deux réels de somme $S$ et de produit $P$ sont les solutions de l’équation $X^2 - SX + P = 0$.
  - |
    Pour le rectangle, note $L$ et $\ell$ ses dimensions : $2(L + \ell) = 34$ et $L\ell = 60$. Pour la question 3, calcule le discriminant.

correction: |
  > **1. Démarche.** On reconnaît une somme et un produit : on résout l’équation du second degré associée.

  **Étape 1 : équation associée.** $x$ et $y$ ont pour somme $10$ et pour produit $21$. Ce sont donc les solutions de $X^2 - 10X + 21 = 0$.

  **Étape 2 : discriminant.** $\Delta = (-10)^2 - 4 \times 1 \times 21 = 100 - 84 = 16 > 0$, et $\sqrt{16} = 4$ :

  $$
  \begin{aligned}
  X_1 &= \frac{10 - 4}{2} = 3 \\
  X_2 &= \frac{10 + 4}{2} = 7
  \end{aligned}
  $$

  **Conclusion.** $x$ et $y$ jouent le même rôle : l’ensemble des solutions est $\{(3\,;\,7)\,;\,(7\,;\,3)\}$.

  > **2. Démarche.** On traduit l’énoncé par une somme et un produit.

  **Étape 1 : mise en équations.** On note $L$ et $\ell$ les dimensions, en cm. Le périmètre est $2(L + \ell)$ et l’aire est $L\ell$ :

  $$
  \begin{cases} 2(L + \ell) = 34 \\ L\ell = 60 \end{cases}
  \iff
  \begin{cases} L + \ell = 17 \\ L\ell = 60 \end{cases}
  $$

  **Étape 2 : équation associée.** $L$ et $\ell$ sont les solutions de $X^2 - 17X + 60 = 0$. $\Delta = 289 - 240 = 49 > 0$, et $\sqrt{49} = 7$ :

  $$
  \begin{aligned}
  X_1 &= \frac{17 - 7}{2} = 5 \\
  X_2 &= \frac{17 + 7}{2} = 12
  \end{aligned}
  $$

  **Conclusion.** Le rectangle mesure $12$ cm sur $5$ cm.

  *Vérification :* $2 \times (12 + 5) = 34$ et $12 \times 5 = 60$.

  > **3. Démarche.** Ces deux réels seraient les solutions de $X^2 - 2X + 5 = 0$.

  **Étape 1 : équation associée.** Ces deux réels seraient les solutions de $X^2 - 2X + 5 = 0$.

  **Étape 2 : discriminant.** $\Delta = (-2)^2 - 4 \times 5 = 4 - 20 = -16 < 0$ : l’équation n’a pas de solution réelle.

  **Conclusion.** Il n’existe pas deux réels de somme $2$ et de produit $5$.

  **À retenir.** Un système « somme et produit » se ramène à une équation du second degré. Si elle a deux racines distinctes, le système a deux solutions, obtenues en échangeant $x$ et $y$.
---
