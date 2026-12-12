---
titre: Le service au tennis
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 6
enonce: |
  Au tennis, un joueur a droit à deux essais pour servir. Pour un joueur donné :

  - il réussit son premier service avec la probabilité $0{,}6$ ; il gagne alors le point avec la probabilité $0{,}75$ ;
  - s’il rate son premier service, il réussit le second avec la probabilité $0{,}9$ ; il gagne alors le point avec la probabilité $0{,}5$ ;
  - s’il rate ses deux services (« double faute »), il perd le point.

  On étudie un point au hasard. On note $R$ l’événement « le premier service est réussi », $S$ l’événement « le second service est réussi » et $G$ l’événement « le joueur gagne le point ».

  1. Construire un arbre pondéré qui décrit la situation.
  2. Calculer la probabilité que le joueur fasse une double faute.
  3. Montrer que $P(G) = 0{,}63$.
  4. Le joueur a gagné le point. Quelle est la probabilité que son premier service ait été réussi ? Donner la valeur exacte, puis une valeur approchée à $10^{-2}$ près.
  5. Les événements $R$ et $G$ sont-ils indépendants ? Interpréter.
  6. Le joueur travaille son premier service. On note $p$ la probabilité de le réussir ; les autres données ne changent pas.
     1. Montrer que $P(G) = 0{,}45 + 0{,}3p$.
     2. Quelle valeur de $p$ doit-il atteindre pour gagner au moins $66\ \%$ des points sur son service ?
indices:
  - |
    L’arbre a trois niveaux sur la branche $\overline{R}$ : d’abord le second service ($S$ ou $\overline{S}$), puis le point ($G$ ou $\overline{G}$). Sur la branche $\overline{S}$, le point est perdu à coup sûr.
  - |
    Question 3 : deux chemins mènent à $G$, $R \cap G$ et $\overline{R} \cap S \cap G$ ; on multiplie le long de chaque chemin, puis on additionne. Question 4 : calcule $P_G(R) = \dfrac{P(R \cap G)}{P(G)}$. Question 6 : remplace $0{,}6$ par $p$ et $0{,}4$ par $1 - p$.
correction: |
  > **1. Démarche.** On suit l’ordre chronologique : premier service, puis (s’il est raté) second service, puis issue du point. Sur chaque branche, on écrit la probabilité conditionnelle donnée par l’énoncé, et on complète à $1$.

  - Premier niveau : $R$ avec $0{,}6$, et $\overline{R}$ avec $0{,}4$.
  - Après $R$ : $G$ avec $0{,}75$, et $\overline{G}$ avec $0{,}25$.
  - Après $\overline{R}$ : $S$ avec $0{,}9$, et $\overline{S}$ avec $0{,}1$.
  - Après $\overline{R} \cap S$ : $G$ avec $0{,}5$, et $\overline{G}$ avec $0{,}5$.
  - Après $\overline{R} \cap \overline{S}$ : le point est perdu, $\overline{G}$ avec la probabilité $1$.

  > **2. Démarche.** La double faute correspond au chemin $\overline{R} \cap \overline{S}$ : on multiplie les probabilités le long de ce chemin.

  $P(\overline{R} \cap \overline{S}) = 0{,}4 \times 0{,}1 = 0{,}04$.

  > **3. Démarche.** On repère tous les chemins qui mènent à $G$, on multiplie le long de chacun, puis on additionne (formule des probabilités totales).

  $$
  P(G) = P(R \cap G) + P(\overline{R} \cap S \cap G) = 0{,}6 \times 0{,}75 + 0{,}4 \times 0{,}9 \times 0{,}5 = 0{,}45 + 0{,}18 = 0{,}63.
  $$

  > **4. Démarche.** On connaît l’issue du point et on cherche ce qui s’est passé avant : on « remonte » l’arbre.

  $$
  P_G(R) = \frac{P(R \cap G)}{P(G)} = \frac{0{,}45}{0{,}63} = \frac{45}{63} = \frac{5}{7} \approx 0{,}71.
  $$

  Quand le joueur gagne un point, c’est dans environ $71\ \%$ des cas après un premier service réussi.

  > **5. Démarche.** On compare $P(R \cap G)$ et $P(R) \times P(G)$.

  $P(R) \times P(G) = 0{,}6 \times 0{,}63 = 0{,}378$, alors que $P(R \cap G) = 0{,}45$ : $R$ et $G$ ne sont **pas indépendants**.

  Interprétation : $P_R(G) = 0{,}75$ est supérieure à $P(G) = 0{,}63$. Réussir son premier service augmente les chances de gagner le point.

  > **6.a. Démarche.** On refait le calcul de la question 3 avec $P(R) = p$ et $P(\overline{R}) = 1 - p$.

  $$
  P(G) = p \times 0{,}75 + (1 - p) \times 0{,}9 \times 0{,}5 = 0{,}75p + 0{,}45 - 0{,}45p = 0{,}45 + 0{,}3p.
  $$

  Vérification : pour $p = 0{,}6$, on retrouve $0{,}45 + 0{,}18 = 0{,}63$.

  > **6.b. Démarche.** « Gagner au moins $66\ \%$ des points » se traduit par l’inéquation $P(G) \geq 0{,}66$.

  $$
  0{,}45 + 0{,}3p \geq 0{,}66 \iff 0{,}3p \geq 0{,}21 \iff p \geq 0{,}7.
  $$

  Il doit réussir au moins $70\ \%$ de ses premiers services.

  **À retenir.** Dans un arbre à plusieurs niveaux, la probabilité d’un chemin est le produit des probabilités de ses branches, et la probabilité d’un événement est la somme des probabilités des chemins qui y mènent. Pour remonter l’arbre, on divise la probabilité d’un chemin par celle de l’événement observé.
---
