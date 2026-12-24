---
titre: Boules de couleur dans une urne
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - denombrement
  - Probabilités (Seconde et Première)
ordre: 2

enonce: |
  Une urne contient $10$ boules indiscernables au toucher : $5$ rouges, $3$ vertes et $2$ bleues.

  **Partie A. Tirage simultané**

  On tire simultanément $3$ boules de l’urne ; tous les tirages sont équiprobables.

  1. Combien de tirages sont possibles ?
  2. Calculer la probabilité de chacun des événements suivants :
     1. $T$ : « les trois boules sont de la même couleur » ;
     2. $U$ : « les trois boules sont de couleurs différentes » ;
     3. $R$ : « au moins une boule est rouge » ;
     4. $D$ : « exactement deux boules sont rouges ».

  **Partie B. Tirage successif sans remise**

  On tire maintenant les $3$ boules une par une, sans remise, en notant l’ordre d’apparition des boules (on imagine les boules numérotées pour les distinguer).

  3. Combien de tirages ordonnés sont possibles ?
  4. Calculer la probabilité d’obtenir, dans cet ordre, une boule rouge, une rouge, puis une verte.
  5. Calculer la probabilité d’obtenir exactement deux boules rouges, et comparer avec la partie A. Commenter.

  **Partie C. Tirage successif avec remise**

  6. On tire $3$ boules une par une, **avec** remise. Calculer la probabilité d’obtenir exactement deux boules rouges.

indices:
  - |
    Partie A : un tirage est une combinaison de $3$ boules parmi $10$. Pour « exactement deux rouges », choisis $2$ rouges parmi $5$ et $1$ boule non rouge parmi $5$. Pour « au moins une rouge », passe par le complémentaire.
  - |
    Partie B : un tirage est une liste ordonnée de $3$ boules distinctes, $10 \times 9 \times 8$ possibilités. Pour exactement deux rouges, choisis d’abord la position de la boule non rouge ($3$ choix). Partie C : $10^3$ tirages, et la même méthode.

correction: |
  > **1. Démarche.** Tirage simultané : l’ordre ne compte pas, pas de répétition. On compte des combinaisons.

  $$
  \binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120.
  $$

  **Conclusion.** $120$ tirages sont possibles.

  > **2. Démarche.** En situation d’équiprobabilité, $P = \dfrac{\text{nombre de cas favorables}}{120}$. On dénombre les cas favorables en choisissant séparément dans chaque couleur.

  **2.a. Événement $T$.** On sépare selon la couleur :

  - trois rouges : $\dbinom{5}{3} = 10$ tirages ;
  - trois vertes : $\dbinom{3}{3} = 1$ tirage ;
  - trois bleues : impossible, car il n’y a que $2$ boules bleues.

  $$
  P(T) = \frac{10 + 1}{120} = \frac{11}{120} \approx 0{,}092.
  $$

  **2.b. Événement $U$.** On prend une boule de chaque couleur : $5 \times 3 \times 2 = 30$ tirages.

  $$
  P(U) = \frac{30}{120} = \frac{1}{4}.
  $$

  **2.c. Événement $R$.** Son contraire est « aucune boule rouge » : on choisit les $3$ boules parmi les $5$ qui ne sont pas rouges, soit $\dbinom{5}{3} = 10$ tirages.

  $$
  \begin{aligned}
  P(R) &= 1 - \frac{10}{120} \\
  &= \frac{110}{120} \\
  &= \frac{11}{12} \approx 0{,}917.
  \end{aligned}
  $$

  **2.d. Événement $D$.** On choisit $2$ rouges parmi $5$, puis $1$ boule parmi les $5$ autres : $\dbinom{5}{2} \times \dbinom{5}{1} = 10 \times 5 = 50$ tirages.

  $$
  P(D) = \frac{50}{120} = \frac{5}{12} \approx 0{,}417.
  $$

  > **3. Démarche.** Tirage successif sans remise : $3$-uplets d’éléments distincts.

  $10$ choix pour la première boule, puis $9$, puis $8$ : $10 \times 9 \times 8 = 720$.

  **Conclusion.** $720$ tirages ordonnés sont possibles.

  > **4. Démarche.** On compte les tirages ordonnés favorables avec le principe multiplicatif : $5$ choix pour la première rouge, $4$ pour la seconde, $3$ pour la verte.

  **Étape 1 : tirages favorables.** $5$ choix pour la première rouge, puis $4$ pour la seconde (une rouge est déjà sortie), puis $3$ pour la verte : $5 \times 4 \times 3 = 60$.

  **Étape 2 : probabilité.** $\dfrac{60}{720} = \dfrac{1}{12}$.

  **Conclusion.** La probabilité d’obtenir rouge, rouge, verte dans cet ordre est $\dfrac{1}{12}$.

  > **5. Démarche.** On choisit la position de la boule non rouge, puis on remplit les trois positions dans l’ordre.

  **Étape 1 : position de la boule non rouge.** Elle est tirée en premier, en deuxième ou en troisième : $3$ possibilités.

  **Étape 2 : choix des boules.** $5 \times 4$ façons de choisir les deux rouges dans l’ordre, et $5$ façons de choisir la boule non rouge.

  **Étape 3 : probabilité.**

  $$
  \frac{3 \times 5 \times 4 \times 5}{720} = \frac{300}{720} = \frac{5}{12}.
  $$

  **Conclusion.** On retrouve $P(D) = \dfrac{5}{12}$. L’événement « exactement deux rouges » ne dépend pas de l’ordre, et chaque tirage simultané correspond à $3! = 6$ tirages ordonnés : $300 = 6 \times 50$ et $720 = 6 \times 120$.

  > **6. Démarche.** Avec remise : $3$-uplets, $10^3$ tirages. On choisit la position de la boule non rouge, puis chaque boule indépendamment.

  **Étape 1 : tirages possibles.** On remet la boule à chaque fois : $10^3 = 1\,000$ tirages.

  **Étape 2 : tirages favorables.** $3$ positions pour la boule non rouge, puis $5$ choix pour chaque rouge et $5$ choix pour la boule non rouge : $3 \times 5 \times 5 \times 5 = 375$.

  **Conclusion.** $p = \dfrac{375}{1\,000} = 0{,}375$. Le résultat est différent de $\dfrac{5}{12} \approx 0{,}417$ : avec remise, la composition de l’urne ne change pas d’un tirage à l’autre.

  **À retenir.** Tirage simultané : combinaisons ; successif sans remise : arrangements ; successif avec remise : $k$-uplets. Tirage simultané et tirage successif sans remise donnent les mêmes probabilités pour les événements qui ne dépendent pas de l’ordre.
---
