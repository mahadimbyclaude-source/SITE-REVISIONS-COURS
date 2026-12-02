---
titre: Une diagonale orthogonale à un plan
type: application
notion: Orthogonalité
difficulte: Moyen
ordre: 4

enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.), muni du repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$.

  1. Donner les coordonnées des vecteurs $\overrightarrow{EC}$, $\overrightarrow{BD}$ et $\overrightarrow{BG}$.
  2. Montrer que la droite $(EC)$ est orthogonale au plan $(BDG)$.
  3. Sans calcul, justifier que les droites $(EC)$ et $(DG)$ sont orthogonales, puis le vérifier par le calcul.
  4. Montrer que le triangle $BDG$ est équilatéral.
  5. Un élève affirme : « $\overrightarrow{EC} \cdot \overrightarrow{BD} = 0$, donc $(EC)$ est orthogonale au plan $(BDG)$. » Pourquoi ce raisonnement est-il incomplet ?

indices:
  - |
    Une droite est orthogonale à un plan si elle est orthogonale à deux droites **sécantes** de ce plan. Ici, $(BD)$ et $(BG)$ sont sécantes en $B$.
  - |
    Une droite orthogonale à un plan est orthogonale à toutes les droites de ce plan, et $(DG)$ est dans le plan $(BDG)$. Pour la question 4, calcule les trois longueurs $BD$, $DG$ et $BG$.

correction: |
  > **1. Démarche.** Coordonnées des sommets, puis « extrémité moins origine ».

  $E(0\,;\,0\,;\,1)$, $C(1\,;\,1\,;\,0)$, $B(1\,;\,0\,;\,0)$, $D(0\,;\,1\,;\,0)$, $G(1\,;\,1\,;\,1)$. Donc $\overrightarrow{EC}(1\,;\,1\,;\,-1)$, $\overrightarrow{BD}(-1\,;\,1\,;\,0)$ et $\overrightarrow{BG}(0\,;\,1\,;\,1)$.

  > **2. Démarche.** On montre que $(EC)$ est orthogonale à deux droites sécantes du plan, $(BD)$ et $(BG)$, avec des produits scalaires.

  $\overrightarrow{EC} \cdot \overrightarrow{BD} = -1 + 1 + 0 = 0$ et $\overrightarrow{EC} \cdot \overrightarrow{BG} = 0 + 1 - 1 = 0$. La droite $(EC)$ est orthogonale aux droites $(BD)$ et $(BG)$, qui sont sécantes en $B$ et contenues dans le plan $(BDG)$. Elle est donc orthogonale à ce plan.

  > **3. Démarche.** Une droite orthogonale à un plan est orthogonale à toutes les droites du plan ; on confirme par un produit scalaire.

  $(DG)$ est contenue dans le plan $(BDG)$, et $(EC)$ est orthogonale à ce plan : elle est donc orthogonale à $(DG)$. Vérification : $\overrightarrow{DG}(1\,;\,0\,;\,1)$ et $\overrightarrow{EC} \cdot \overrightarrow{DG} = 1 + 0 - 1 = 0$.

  > **4. Démarche.** On calcule les trois côtés (le repère est orthonormé).

  $BD = \sqrt{1 + 1 + 0} = \sqrt{2}$, $BG = \sqrt{0 + 1 + 1} = \sqrt{2}$ et $DG = \sqrt{1 + 0 + 1} = \sqrt{2}$ : le triangle $BDG$ est équilatéral (ses côtés sont des diagonales de faces du cube).

  > **5. Démarche.** On se rappelle la condition exacte du théorème.

  Être orthogonale à **une** droite du plan ne suffit pas : il faut être orthogonale à **deux droites sécantes** du plan. Par exemple, $(AE)$ est orthogonale à $(BD)$ (elle est verticale, $(BD)$ est horizontale), mais elle n’est pas orthogonale au plan $(BDG)$, puisque $\overrightarrow{AE} \cdot \overrightarrow{BG} = 1 \neq 0$.

  **À retenir.** Pour montrer qu’une droite est orthogonale à un plan, on montre qu’elle est orthogonale à deux droites sécantes de ce plan (deux produits scalaires nuls). On en déduit qu’elle est orthogonale à toutes les droites du plan.
---
