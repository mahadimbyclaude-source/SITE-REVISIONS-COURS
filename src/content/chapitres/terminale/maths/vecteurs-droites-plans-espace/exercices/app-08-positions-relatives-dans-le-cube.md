---
titre: Positions relatives dans un cube
type: application
notion: Positions relatives
difficulte: Facile
ordre: 8

enonce: |
  $ABCDEFGH$ est un cube (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.). Justifier chaque réponse.

  1. Donner la position relative des droites :
     1. $(EF)$ et $(DC)$ ;
     2. $(AE)$ et $(BC)$ ;
     3. $(AC)$ et $(BD)$ ;
     4. $(EG)$ et $(AC)$.
  2. Donner la position relative de la droite et du plan :
     1. $(EG)$ et le plan $(ABC)$ ;
     2. $(AG)$ et le plan $(EFG)$ ;
     3. $(FH)$ et le plan $(ABD)$.
  3. Les plans $(ABF)$ et $(DCG)$ sont-ils parallèles ?
  4. On note $O$ et $O'$ les centres des faces $ABCD$ et $EFGH$. Montrer que les plans $(ACG)$ et $(BDH)$ sont sécants suivant la droite $(OO')$.

indices:
  - |
    Repère les vecteurs égaux grâce aux faces : $\overrightarrow{EF} = \overrightarrow{DC}$, $\overrightarrow{EG} = \overrightarrow{AC}$, $\overrightarrow{FH} = \overrightarrow{BD}$. Deux droites qui ne se coupent pas et ne sont pas parallèles sont non coplanaires.
  - |
    Pour la question 4, l’intersection de deux plans sécants est une droite : il suffit de trouver deux points communs. $O$ est le milieu de $[AC]$ et de $[BD]$.

correction: |
  > **1. Démarche.** On cherche d’abord des vecteurs directeurs colinéaires (droites parallèles), puis un point commun (droites sécantes) ; si aucun des deux, les droites sont non coplanaires.

  1. $\overrightarrow{EF} = \overrightarrow{AB} = \overrightarrow{DC}$ : les droites $(EF)$ et $(DC)$ sont parallèles (strictement, car $E$ n’est pas sur $(DC)$, qui est dans la face du bas).
  2. $(AE)$ est verticale, $(BC)$ est horizontale : elles ne sont pas parallèles. $(BC)$ est dans le plan du bas, qui ne coupe $(AE)$ qu’en $A$, et $A \notin (BC)$ : elles n’ont aucun point commun. Elles sont non coplanaires.
  3. $(AC)$ et $(BD)$ sont les diagonales du carré $ABCD$ : elles sont sécantes en son centre.
  4. $\overrightarrow{EG} = \overrightarrow{EF} + \overrightarrow{FG} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ : les droites sont parallèles (strictement, car $E \notin (AC)$).

  > **2. Démarche.** Une droite est parallèle à un plan si elle est parallèle à une droite de ce plan ; elle y est contenue si, en plus, l’un de ses points est dans le plan. Sinon, elle le coupe en un point.

  1. $(EG)$ est parallèle à $(AC)$, qui est contenue dans le plan $(ABC)$ : $(EG)$ est parallèle au plan $(ABC)$, et strictement, car $E$ n’est pas dans la face du bas.
  2. $G$ est à la fois sur $(AG)$ et dans le plan $(EFG)$ (face du haut). Comme $A$ n’est pas dans ce plan, la droite n’y est pas contenue : elle coupe le plan $(EFG)$ en $G$.
  3. $\overrightarrow{FH} = \overrightarrow{FE} + \overrightarrow{EH} = \overrightarrow{BA} + \overrightarrow{AD} = \overrightarrow{BD}$, et $(BD)$ est contenue dans le plan $(ABD)$ : $(FH)$ est strictement parallèle à ce plan (elle est dans la face du haut).

  > **3. Démarche.** On montre que deux droites sécantes de l’un des plans sont parallèles à l’autre plan.

  $(DC)$ et $(DH)$ sont sécantes en $D$ et contenues dans le plan $(DCG)$. Or $(DC) \parallel (AB)$ et $(DH) \parallel (AE)$, qui sont dans le plan $(ABF)$. Les plans $(ABF)$ et $(DCG)$ sont donc parallèles : ce sont les faces avant et arrière du cube.

  > **4. Démarche.** On trouve deux points communs aux deux plans, puis on vérifie que les plans sont distincts.

  - $O$ est le milieu de $[AC]$, donc $O \in (ACG)$ ; c’est aussi le milieu de $[BD]$, donc $O \in (BDH)$.
  - De même, $O'$ est le milieu de $[EG]$ et de $[FH]$. Or $E$ est dans le plan $(ACG)$ (car $ACGE$ est un rectangle) et $F$ dans le plan $(BDH)$ (car $BDHF$ est un rectangle) : $O'$ appartient aux deux plans.

  Les plans sont distincts ($B$ n’est pas dans $(ACG)$), donc sécants, et leur intersection est la droite $(OO')$.

  **À retenir.** Dans l’espace, deux droites sans point commun sont soit parallèles, soit non coplanaires. Une droite est parallèle à un plan si elle est parallèle à une droite de ce plan. L’intersection de deux plans sécants se trouve avec deux points communs.
---
