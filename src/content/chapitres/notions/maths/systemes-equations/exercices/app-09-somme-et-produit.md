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

  $x$ et $y$ sont les solutions de $X^2 - 10X + 21 = 0$. $\Delta = 100 - 84 = 16$, donc $X = \dfrac{10 - 4}{2} = 3$ ou $X = \dfrac{10 + 4}{2} = 7$. Les solutions sont $(3\,;\,7)$ et $(7\,;\,3)$.

  > **2. Démarche.** On traduit l’énoncé par une somme et un produit.

  Avec $L$ et $\ell$ en cm : $L + \ell = 17$ et $L\ell = 60$. Ce sont les solutions de $X^2 - 17X + 60 = 0$ : $\Delta = 289 - 240 = 49$, donc $X = \dfrac{17 - 7}{2} = 5$ ou $X = \dfrac{17 + 7}{2} = 12$. Le rectangle mesure $12$ cm sur $5$ cm. Vérification : $2 \times 17 = 34$ et $12 \times 5 = 60$.

  > **3. Démarche.** Ces deux réels seraient les solutions de $X^2 - 2X + 5 = 0$.

  $\Delta = 4 - 20 = -16 < 0$ : l’équation n’a pas de solution réelle. Il n’existe donc pas deux réels de somme $2$ et de produit $5$.

  **À retenir.** Un système « somme et produit » se ramène à une équation du second degré. Si elle a deux racines distinctes, le système a deux solutions, obtenues en échangeant $x$ et $y$.
---
