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

  **1.a.** Dans le cube, $\overrightarrow{EF} = \overrightarrow{AB} = \overrightarrow{DC}$ : les droites $(EF)$ et $(DC)$ sont **parallèles**. Elles le sont strictement, car $E$ n’est pas sur $(DC)$, qui est dans la face du bas.

  **1.b.** $\overrightarrow{AE}$ et $\overrightarrow{BC}$ ne sont pas colinéaires : l’un est vertical, l’autre horizontal. Les droites ne sont pas parallèles. De plus, $(BC)$ est dans le plan de la face du bas, qui ne coupe $(AE)$ qu’en $A$, et $A \notin (BC)$ : elles n’ont aucun point commun. Elles sont **non coplanaires**.

  **1.c.** $(AC)$ et $(BD)$ sont les diagonales du carré $ABCD$ : elles sont **sécantes** en son centre.

  **1.d.** Avec la relation de Chasles :

  $$
  \begin{aligned}
  \overrightarrow{EG} &= \overrightarrow{EF} + \overrightarrow{FG} \\
  &= \overrightarrow{AB} + \overrightarrow{BC} \\
  &= \overrightarrow{AC}.
  \end{aligned}
  $$

  Les droites $(EG)$ et $(AC)$ sont **parallèles**, strictement car $E \notin (AC)$.

  > **2. Démarche.** Une droite est parallèle à un plan si elle est parallèle à une droite de ce plan ; elle y est contenue si, en plus, l’un de ses points est dans le plan. Sinon, elle le coupe en un point.

  **2.a.** D’après la question 1.d, $(EG)$ est parallèle à $(AC)$, qui est contenue dans le plan $(ABC)$. Donc $(EG)$ est **parallèle** au plan $(ABC)$. Elle l’est strictement, car $E$ n’est pas dans la face du bas.

  **2.b.** $G$ est à la fois sur la droite $(AG)$ et dans le plan $(EFG)$ (face du haut). $A$ n’est pas dans ce plan, donc la droite n’y est pas contenue. La droite $(AG)$ est **sécante** au plan $(EFG)$, au point $G$.

  **2.c.** Avec la relation de Chasles :

  $$
  \begin{aligned}
  \overrightarrow{FH} &= \overrightarrow{FE} + \overrightarrow{EH} \\
  &= \overrightarrow{BA} + \overrightarrow{AD} \\
  &= \overrightarrow{BD}.
  \end{aligned}
  $$

  La droite $(BD)$ est contenue dans le plan $(ABD)$, donc $(FH)$ est **parallèle** à ce plan. Elle l’est strictement, car elle est dans la face du haut.

  > **3. Démarche.** On montre que deux droites sécantes de l’un des plans sont parallèles à l’autre plan.

  **Étape 1 : deux droites sécantes du plan $(DCG)$.** $(DC)$ et $(DH)$ sont sécantes en $D$ et contenues dans le plan $(DCG)$.

  **Étape 2 : parallélisme avec le plan $(ABF)$.** $(DC)$ est parallèle à $(AB)$, et $(DH)$ est parallèle à $(AE)$. Les droites $(AB)$ et $(AE)$ sont contenues dans le plan $(ABF)$.

  **Conclusion.** Deux droites sécantes du plan $(DCG)$ sont parallèles au plan $(ABF)$ : les plans $(ABF)$ et $(DCG)$ sont parallèles. Ce sont les faces avant et arrière du cube.

  > **4. Démarche.** On trouve deux points communs aux deux plans, puis on vérifie que les plans sont distincts.

  **Étape 1 : le point $O$.** $O$ est le milieu de $[AC]$, donc $O \in (ACG)$. C’est aussi le milieu de $[BD]$, donc $O \in (BDH)$.

  **Étape 2 : le point $O'$.** $O'$ est le milieu de $[EG]$. Or $ACGE$ est un rectangle, donc $E \in (ACG)$, et $O' \in (ACG)$. De même, $O'$ est le milieu de $[FH]$ et $BDHF$ est un rectangle, donc $O' \in (BDH)$.

  **Étape 3 : plans distincts.** $B$ n’est pas dans le plan $(ACG)$ : les deux plans ne sont pas confondus.

  **Conclusion.** Les plans $(ACG)$ et $(BDH)$ sont distincts et ont deux points communs, $O$ et $O'$ : ils sont sécants suivant la droite $(OO')$.

  **À retenir.** Dans l’espace, deux droites sans point commun sont soit parallèles, soit non coplanaires. Une droite est parallèle à un plan si elle est parallèle à une droite de ce plan. L’intersection de deux plans sécants se trouve avec deux points communs.
---
