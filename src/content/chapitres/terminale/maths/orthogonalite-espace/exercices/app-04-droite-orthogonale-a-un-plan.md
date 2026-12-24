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

  **Étape 1 : coordonnées des points.** $E(0\,;\,0\,;\,1)$, $C(1\,;\,1\,;\,0)$, $B(1\,;\,0\,;\,0)$, $D(0\,;\,1\,;\,0)$ et $G(1\,;\,1\,;\,1)$.

  **Étape 2 : coordonnées des vecteurs.**

  $$
  \begin{aligned}
  \overrightarrow{EC}&(1 - 0\,;\,1 - 0\,;\,0 - 1) = (1\,;\,1\,;\,-1) \\
  \overrightarrow{BD}&(0 - 1\,;\,1 - 0\,;\,0 - 0) = (-1\,;\,1\,;\,0) \\
  \overrightarrow{BG}&(1 - 1\,;\,1 - 0\,;\,1 - 0) = (0\,;\,1\,;\,1)
  \end{aligned}
  $$

  > **2. Démarche.** On montre que $(EC)$ est orthogonale à deux droites sécantes du plan, $(BD)$ et $(BG)$, avec des produits scalaires.

  **Étape 1 : deux produits scalaires.**

  $$
  \begin{aligned}
  \overrightarrow{EC} \cdot \overrightarrow{BD} &= -1 + 1 + 0 = 0 \\
  \overrightarrow{EC} \cdot \overrightarrow{BG} &= 0 + 1 - 1 = 0
  \end{aligned}
  $$

  La droite $(EC)$ est donc orthogonale aux droites $(BD)$ et $(BG)$.

  **Étape 2 : deux droites sécantes du plan.** $(BD)$ et $(BG)$ sont contenues dans le plan $(BDG)$ et se coupent en $B$.

  **Conclusion.** La droite $(EC)$ est orthogonale à deux droites sécantes du plan $(BDG)$ : elle est orthogonale à ce plan.

  > **3. Démarche.** Une droite orthogonale à un plan est orthogonale à toutes les droites du plan ; on confirme par un produit scalaire.

  **Étape 1 : sans calcul.** La droite $(DG)$ est contenue dans le plan $(BDG)$, et $(EC)$ est orthogonale à ce plan. Donc $(EC)$ est orthogonale à $(DG)$.

  **Étape 2 : vérification.** $\overrightarrow{DG}(1\,;\,0\,;\,1)$, donc :

  $$
  \overrightarrow{EC} \cdot \overrightarrow{DG} = 1 + 0 - 1 = 0.
  $$

  **Conclusion.** Les droites $(EC)$ et $(DG)$ sont bien orthogonales.

  > **4. Démarche.** On calcule les trois côtés (le repère est orthonormé).

  $$
  \begin{aligned}
  BD &= \sqrt{(-1)^2 + 1^2 + 0^2} = \sqrt{2} \\
  BG &= \sqrt{0^2 + 1^2 + 1^2} = \sqrt{2} \\
  DG &= \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}
  \end{aligned}
  $$

  **Conclusion.** Les trois côtés ont la même longueur : le triangle $BDG$ est équilatéral. Ses côtés sont des diagonales de faces du cube.

  > **5. Démarche.** On se rappelle la condition exacte du théorème.

  **Étape 1 : ce qui manque.** Être orthogonale à **une** droite du plan ne suffit pas. Il faut être orthogonale à **deux droites sécantes** de ce plan.

  **Étape 2 : contre-exemple.** La droite $(AE)$ est orthogonale à $(BD)$ : $\overrightarrow{AE}(0\,;\,0\,;\,1)$ et $\overrightarrow{AE} \cdot \overrightarrow{BD} = 0$. Pourtant, elle n’est pas orthogonale au plan $(BDG)$, car $\overrightarrow{AE} \cdot \overrightarrow{BG} = 1 \neq 0$.

  **Conclusion.** Le raisonnement est incomplet : il faut aussi vérifier que $\overrightarrow{EC} \cdot \overrightarrow{BG} = 0$, comme à la question 2.

  **À retenir.** Pour montrer qu’une droite est orthogonale à un plan, on montre qu’elle est orthogonale à deux droites sécantes de ce plan (deux produits scalaires nuls). On en déduit qu’elle est orthogonale à toutes les droites du plan.
---
