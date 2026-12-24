---
titre: Compléter un arbre pondéré
type: application
notion: Arbre pondéré
difficulte: Facile
ordre: 3

enonce: |
  Soit $A$ et $B$ deux événements avec $P(A) = 0{,}6$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}2$.

  1. Construire l’arbre pondéré correspondant, en écrivant toutes les probabilités sur les branches.
  2. Calculer la probabilité de chacune des quatre feuilles.
  3. Vérifier que la somme des feuilles vaut $1$.

indices:
  - |
    Piste générale : le premier niveau est $A$ ou $\overline{A}$, le second niveau est $B$ ou $\overline{B}$. Les probabilités du second niveau sont conditionnelles.
  - |
    Plus précis : sur les branches issues de $\overline{A}$, on a $P_{\overline{A}}(B) = 0{,}2$ et donc $P_{\overline{A}}(\overline{B}) = 0{,}8$.

correction: |
  > **1. Démarche.** Au premier niveau de l’arbre, on met $A$ et $\overline{A}$ ; au second niveau, $B$ et $\overline{B}$ avec les probabilités **conditionnelles**. On complète les branches manquantes grâce à la règle : la somme des branches issues d’un même point vaut $1$.

  **Étape 1 : premier niveau.** $P(\overline{A}) = 1 - P(A) = 1 - 0{,}6 = 0{,}4$.

  **Étape 2 : second niveau.** Après $A$, $P_A(\overline{B}) = 1 - 0{,}5 = 0{,}5$. Après $\overline{A}$, $P_{\overline{A}}(\overline{B}) = 1 - 0{,}2 = 0{,}8$.

  **Étape 3 : arbre complet.**

  $$
  \begin{array}{ccccc}
   & & & \overset{0{,}5}{\nearrow} & B \\
   & \overset{0{,}6}{\nearrow} & A & & \\
   & & & \underset{0{,}5}{\searrow} & \overline{B} \\
  \bullet & & & & \\
   & & & \overset{0{,}2}{\nearrow} & B \\
   & \underset{0{,}4}{\searrow} & \overline{A} & & \\
   & & & \underset{0{,}8}{\searrow} & \overline{B}
  \end{array}
  $$

  > **2. Démarche.** Chaque feuille est au bout d’un chemin. Sa probabilité est le **produit** des probabilités rencontrées sur ce chemin.

  - $P(A \cap B) = 0{,}6 \times 0{,}5 = 0{,}30$ ;
  - $P(A \cap \overline{B}) = 0{,}6 \times 0{,}5 = 0{,}30$ ;
  - $P(\overline{A} \cap B) = 0{,}4 \times 0{,}2 = 0{,}08$ ;
  - $P(\overline{A} \cap \overline{B}) = 0{,}4 \times 0{,}8 = 0{,}32$.

  > **3. Démarche.** On additionne les quatre probabilités.

  $$
  0{,}30 + 0{,}30 + 0{,}08 + 0{,}32 = 1.
  $$

  **Conclusion.** La somme vaut bien $1$ : les quatre feuilles décrivent tous les cas possibles, sans se recouper.

  **À retenir.** Deux règles suffisent pour utiliser un arbre : la somme des branches issues d’un même point vaut $1$, et on **multiplie** le long d’un chemin. Vérifier que la somme des feuilles vaut $1$ permet de repérer une erreur.
---
