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

  **Étape 1 : premier service.** $P(R) = 0{,}6$, donc $P(\overline{R}) = 0{,}4$.

  **Étape 2 : après un premier service réussi.** Le point se joue directement : $P_R(G) = 0{,}75$, donc $P_R(\overline{G}) = 0{,}25$.

  **Étape 3 : après un premier service raté.** Il y a un second service : $P_{\overline{R}}(S) = 0{,}9$, donc $P_{\overline{R}}(\overline{S}) = 0{,}1$.

  - S’il est réussi, le joueur gagne le point avec la probabilité $0{,}5$ et le perd avec la probabilité $0{,}5$.
  - S’il est raté, c’est la double faute : le point est perdu, la branche s’arrête.

  **Étape 4 : arbre.**

  $$
  \begin{array}{ccccccc}
   & & & \overset{0{,}75}{\nearrow} & G & & \\
   & \overset{0{,}6}{\nearrow} & R & & & & \\
   & & & \underset{0{,}25}{\searrow} & \overline{G} & & \\
  \bullet & & & & & \overset{0{,}5}{\nearrow} & G \\
   & & & \overset{0{,}9}{\nearrow} & S & & \\
   & \underset{0{,}4}{\searrow} & \overline{R} & & & \underset{0{,}5}{\searrow} & \overline{G} \\
   & & & \underset{0{,}1}{\searrow} & \overline{S} & &
  \end{array}
  $$

  > **2. Démarche.** La double faute correspond au chemin $\overline{R} \cap \overline{S}$ : on multiplie les probabilités le long de ce chemin.

  $$
  \begin{aligned}
  P(\overline{R} \cap \overline{S}) &= P(\overline{R}) \times P_{\overline{R}}(\overline{S}) \\
  &= 0{,}4 \times 0{,}1 \\
  &= 0{,}04.
  \end{aligned}
  $$

  **Conclusion.** Le joueur fait une double faute avec la probabilité $0{,}04$, soit $4\ \%$ des points.

  > **3. Démarche.** On repère tous les chemins qui mènent à $G$, on multiplie le long de chacun, puis on additionne (formule des probabilités totales).

  Deux chemins mènent à $G$ :

  - premier service réussi, puis point gagné : $0{,}6 \times 0{,}75 = 0{,}45$ ;
  - premier service raté, second service réussi, puis point gagné : $0{,}4 \times 0{,}9 \times 0{,}5 = 0{,}18$.

  On additionne :

  $$
  \begin{aligned}
  P(G) &= P(R \cap G) + P(\overline{R} \cap S \cap G) \\
  &= 0{,}45 + 0{,}18 \\
  &= 0{,}63.
  \end{aligned}
  $$

  **Conclusion.** Le joueur gagne le point avec la probabilité $0{,}63$.

  > **4. Démarche.** On connaît l’issue du point et on cherche ce qui s’est passé avant : on « remonte » l’arbre.

  $$
  \begin{aligned}
  P_G(R) &= \frac{P(R \cap G)}{P(G)} \\
  &= \frac{0{,}45}{0{,}63} \\
  &= \frac{45}{63} \\
  &= \frac{5}{7}.
  \end{aligned}
  $$

  **Conclusion.** La probabilité cherchée est $\dfrac{5}{7}$, soit environ $0{,}71$ : quand le joueur gagne un point, c’est dans environ $71\ \%$ des cas après un premier service réussi.

  > **5. Démarche.** On compare $P(R \cap G)$ et $P(R) \times P(G)$.

  **Étape 1 : produit.**

  $$
  P(R) \times P(G) = 0{,}6 \times 0{,}63 = 0{,}378.
  $$

  **Étape 2 : comparaison.** On a trouvé $P(R \cap G) = 0{,}45$, et $0{,}45 \neq 0{,}378$.

  **Conclusion.** Les événements $R$ et $G$ ne sont **pas indépendants**. De plus, $P_R(G) = 0{,}75$ est supérieure à $P(G) = 0{,}63$ : réussir son premier service augmente les chances de gagner le point.

  > **6.a. Démarche.** On refait le calcul de la question 3 avec $P(R) = p$ et $P(\overline{R}) = 1 - p$.

  On remplace $0{,}6$ par $p$ et $0{,}4$ par $1 - p$ dans le calcul de la question 3 :

  $$
  \begin{aligned}
  P(G) &= p \times 0{,}75 + (1 - p) \times 0{,}9 \times 0{,}5 \\
  &= 0{,}75p + 0{,}45(1 - p) \\
  &= 0{,}75p + 0{,}45 - 0{,}45p \\
  &= 0{,}45 + 0{,}3p.
  \end{aligned}
  $$

  *Vérification :* pour $p = 0{,}6$, on retrouve $0{,}45 + 0{,}18 = 0{,}63$.

  > **6.b. Démarche.** « Gagner au moins $66\ \%$ des points » se traduit par l’inéquation $P(G) \geq 0{,}66$.

  $$
  \begin{aligned}
  & P(G) \geq 0{,}66 \\
  \iff\ & 0{,}45 + 0{,}3p \geq 0{,}66 \\
  \iff\ & 0{,}3p \geq 0{,}21 \\
  \iff\ & p \geq \frac{0{,}21}{0{,}3} \\
  \iff\ & p \geq 0{,}7.
  \end{aligned}
  $$

  On a divisé par $0{,}3$, qui est positif : le sens de l’inégalité ne change pas.

  **Conclusion.** Il doit réussir au moins $70\ \%$ de ses premiers services.

  **À retenir.** Dans un arbre à plusieurs niveaux, la probabilité d’un chemin est le produit des probabilités de ses branches, et la probabilité d’un événement est la somme des probabilités des chemins qui y mènent. Pour remonter l’arbre, on divise la probabilité d’un chemin par celle de l’événement observé.
---
