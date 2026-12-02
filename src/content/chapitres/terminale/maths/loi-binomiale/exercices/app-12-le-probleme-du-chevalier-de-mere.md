---
titre: Le pari du chevalier de Méré
type: application
notion: Loi binomiale
difficulte: Moyen
ordre: 12

enonce: |
  Au XVIIe siècle, le chevalier de Méré, joueur passionné, se posait la question suivante : vaut-il mieux parier sur l’apparition d’au moins un $6$ en lançant $4$ fois un dé, ou sur l’apparition d’au moins un double $6$ en lançant $24$ fois deux dés ? Il pensait que les deux paris se valaient.

  1. On lance $4$ fois un dé équilibré ; $X$ est le nombre de $6$ obtenus. Donner la loi de $X$, puis calculer $P(X \geq 1)$ au millième.
  2. On lance $24$ fois deux dés équilibrés ; $Y$ est le nombre de doubles $6$ obtenus.
     1. Quelle est la probabilité d’obtenir un double $6$ en un lancer de deux dés ?
     2. Donner la loi de $Y$, puis calculer $P(Y \geq 1)$ au millième.
  3. Quel pari est le plus avantageux ?
  4. Le raisonnement du chevalier était le suivant : « un double $6$ est $6$ fois moins probable qu’un $6$, donc il suffit de lancer $6$ fois plus souvent ». Combien de lancers de deux dés faut-il en réalité pour que la probabilité d’obtenir au moins un double $6$ dépasse $\dfrac{1}{2}$ ?

indices:
  - |
    Dans chaque cas, on répète de façon identique et indépendante une épreuve de Bernoulli : pour $Y$, le succès « double $6$ » a pour probabilité $\dfrac{1}{36}$. Et $P(X \geq 1) = 1 - P(X = 0)$.
  - |
    Question 4 : résous $1 - \left(\dfrac{35}{36}\right)^n > \dfrac{1}{2}$ avec le logarithme, sans oublier que $\ln\dfrac{35}{36} < 0$.

correction: |
  > **1. Démarche.** Schéma de Bernoulli : $4$ lancers identiques et indépendants, succès « obtenir $6$ ». Puis complémentaire de « aucun $6$ ».

  $X$ suit $\mathcal{B}\left(4\,;\,\dfrac{1}{6}\right)$, et $P(X \geq 1) = 1 - \left(\dfrac{5}{6}\right)^4 = 1 - \dfrac{625}{1\,296} \approx 0,518$.

  > **2. Démarche.** Un lancer de deux dés a $36$ issues équiprobables (couples de résultats) ; une seule donne un double $6$. Puis même méthode.

  1. $P(\text{double } 6) = \dfrac{1}{36}$.
  2. $Y$ suit $\mathcal{B}\left(24\,;\,\dfrac{1}{36}\right)$, et $P(Y \geq 1) = 1 - \left(\dfrac{35}{36}\right)^{24} \approx 0,491$.

  > **3. Démarche.** On compare les deux probabilités de gain.

  $0,518 > 0,5 > 0,491$ : le premier pari est favorable au joueur, le second lui est défavorable. Les deux paris ne se valent pas, et l’écart est suffisant pour être remarqué par un joueur régulier.

  > **4. Démarche.** On cherche le plus petit $n$ tel que $1 - \left(\dfrac{35}{36}\right)^n > \dfrac{1}{2}$, c’est-à-dire $\left(\dfrac{35}{36}\right)^n < \dfrac{1}{2}$, en passant au logarithme.

  $$
  n\ln\frac{35}{36} < \ln\frac{1}{2} \iff n > \frac{\ln 0,5}{\ln\frac{35}{36}} \approx 24,6,
  $$

  car $\ln\dfrac{35}{36} < 0$. Il faut donc $25$ lancers. Le raisonnement « proportionnel » du chevalier est faux, car $P(X \geq 1) = 1 - (1 - p)^n$ n’est pas proportionnelle à $n$ (elle ne peut d’ailleurs pas dépasser $1$).

  **À retenir.** La probabilité d’au moins un succès en $n$ épreuves vaut $1 - (1 - p)^n$ : elle n’est pas proportionnelle au nombre d’épreuves. On compare des paris en calculant précisément ces probabilités.
---
