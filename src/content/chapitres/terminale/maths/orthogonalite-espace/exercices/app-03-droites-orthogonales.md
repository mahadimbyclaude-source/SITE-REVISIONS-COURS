---
titre: Droites orthogonales
type: application
notion: Orthogonalité
difficulte: Facile
ordre: 3

enonce: |
  1. $ABCDEFGH$ est un cube (face du bas $ABCD$, $E$ au-dessus de $A$, etc.), muni du repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$. Les droites suivantes sont-elles orthogonales ?
     1. $(AE)$ et $(BC)$ ;
     2. $(AF)$ et $(CH)$ ;
     3. $(BG)$ et $(DE)$ ;
     4. $(AG)$ et $(BF)$.
  2. Les droites $(AF)$ et $(CH)$ sont-elles perpendiculaires ?
  3. Dans un repère orthonormé, on considère les droites
     $$
     d_1 : \begin{cases} x = 1 + 2t \\ y = -t \\ z = 3t \end{cases} \ (t \in \R) \qquad \text{et} \qquad d_2 : \begin{cases} x = s \\ y = 2 + s \\ z = -1 + ms \end{cases} \ (s \in \R).
     $$
     Déterminer le réel $m$ pour lequel $d_1$ et $d_2$ sont orthogonales.

indices:
  - |
    Deux droites sont orthogonales si leurs vecteurs directeurs ont un produit scalaire nul. Écris les coordonnées des vecteurs directeurs avec celles des sommets du cube.
  - |
    Perpendiculaires = orthogonales **et** sécantes. On a montré dans le cours que $A$, $C$, $F$, $H$ ne sont pas coplanaires. Pour la question 3, lis les vecteurs directeurs sur les coefficients des paramètres.

correction: |
  > **1. Démarche.** Pour chaque couple, on calcule le produit scalaire de deux vecteurs directeurs : il est nul si et seulement si les droites sont orthogonales.

  **1.a.** $\overrightarrow{AE}(0\,;\,0\,;\,1)$ et $\overrightarrow{BC}(0\,;\,1\,;\,0)$ :

  $$
  \overrightarrow{AE} \cdot \overrightarrow{BC} = 0 + 0 + 0 = 0.
  $$

  Les droites $(AE)$ et $(BC)$ sont orthogonales.

  **1.b.** $\overrightarrow{AF}(1\,;\,0\,;\,1)$ et $\overrightarrow{CH}(-1\,;\,0\,;\,1)$ :

  $$
  \overrightarrow{AF} \cdot \overrightarrow{CH} = -1 + 0 + 1 = 0.
  $$

  Les droites $(AF)$ et $(CH)$ sont orthogonales.

  **1.c.** $\overrightarrow{BG}(0\,;\,1\,;\,1)$ et $\overrightarrow{DE}(0\,;\,-1\,;\,1)$ :

  $$
  \overrightarrow{BG} \cdot \overrightarrow{DE} = 0 - 1 + 1 = 0.
  $$

  Les droites $(BG)$ et $(DE)$ sont orthogonales.

  **1.d.** $\overrightarrow{AG}(1\,;\,1\,;\,1)$ et $\overrightarrow{BF}(0\,;\,0\,;\,1)$ :

  $$
  \overrightarrow{AG} \cdot \overrightarrow{BF} = 0 + 0 + 1 = 1 \neq 0.
  $$

  Les droites $(AG)$ et $(BF)$ ne sont pas orthogonales.

  > **2. Démarche.** Deux droites perpendiculaires sont orthogonales et sécantes ; deux droites sécantes sont coplanaires.

  **Étape 1 : hypothèse.** On suppose que $(AF)$ et $(CH)$ sont sécantes. Deux droites sécantes sont dans un même plan, donc les points $A$, $F$, $C$ et $H$ seraient coplanaires.

  **Étape 2 : contradiction.** Ce n’est pas le cas : $ACFH$ est un tétraèdre.

  **Conclusion.** Les droites $(AF)$ et $(CH)$ sont orthogonales, mais elles ne se coupent pas : elles ne sont **pas** perpendiculaires.

  > **3. Démarche.** On lit les vecteurs directeurs, puis on écrit que leur produit scalaire est nul.

  **Étape 1 : vecteurs directeurs.** Les coefficients du paramètre donnent $\vec{u}_1(2\,;\,-1\,;\,3)$ et $\vec{u}_2(1\,;\,1\,;\,m)$.

  **Étape 2 : produit scalaire.**

  $$
  \begin{aligned}
  \vec{u}_1 \cdot \vec{u}_2 &= 2 \times 1 + (-1) \times 1 + 3 \times m \\
  &= 1 + 3m.
  \end{aligned}
  $$

  **Étape 3 : équation.** $1 + 3m = 0 \iff m = -\dfrac{1}{3}$.

  **Conclusion.** Les droites $d_1$ et $d_2$ sont orthogonales si et seulement si $m = -\dfrac{1}{3}$.

  **À retenir.** L’orthogonalité de deux droites ne dépend que de leurs vecteurs directeurs : produit scalaire nul. Dans l’espace, deux droites orthogonales peuvent ne pas se couper ; elles ne sont perpendiculaires que si elles sont, en plus, sécantes.
---
