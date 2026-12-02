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

  1. $\overrightarrow{AE}(0\,;\,0\,;\,1) \cdot \overrightarrow{BC}(0\,;\,1\,;\,0) = 0$ : orthogonales.
  2. $\overrightarrow{AF}(1\,;\,0\,;\,1) \cdot \overrightarrow{CH}(-1\,;\,0\,;\,1) = -1 + 0 + 1 = 0$ : orthogonales.
  3. $\overrightarrow{BG}(0\,;\,1\,;\,1) \cdot \overrightarrow{DE}(0\,;\,-1\,;\,1) = 0 - 1 + 1 = 0$ : orthogonales.
  4. $\overrightarrow{AG}(1\,;\,1\,;\,1) \cdot \overrightarrow{BF}(0\,;\,0\,;\,1) = 1 \neq 0$ : pas orthogonales.

  > **2. Démarche.** Deux droites perpendiculaires sont orthogonales et sécantes ; deux droites sécantes sont coplanaires.

  Si $(AF)$ et $(CH)$ étaient sécantes, elles seraient dans un même plan, et les points $A$, $F$, $C$, $H$ seraient coplanaires. Or ce n’est pas le cas ($ACFH$ est un tétraèdre). Les droites $(AF)$ et $(CH)$ sont donc orthogonales mais **pas** perpendiculaires.

  > **3. Démarche.** On lit les vecteurs directeurs, puis on écrit que leur produit scalaire est nul.

  $\vec{u}_1(2\,;\,-1\,;\,3)$ et $\vec{u}_2(1\,;\,1\,;\,m)$ : $\vec{u}_1 \cdot \vec{u}_2 = 2 - 1 + 3m = 1 + 3m$. Il est nul si et seulement si $m = -\dfrac{1}{3}$.

  **À retenir.** L’orthogonalité de deux droites ne dépend que de leurs vecteurs directeurs : produit scalaire nul. Dans l’espace, deux droites orthogonales peuvent ne pas se couper ; elles ne sont perpendiculaires que si elles sont, en plus, sécantes.
---
