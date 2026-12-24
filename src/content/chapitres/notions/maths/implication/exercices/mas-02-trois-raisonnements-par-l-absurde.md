---
titre: Trois raisonnements par l’absurde
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - implication
  - Second degré (Première)
ordre: 2

enonce: |
  **Partie A. Pas de solution rationnelle**

  Soient $a$, $b$, $c$ trois entiers **impairs**. On veut montrer que l’équation $ax^2 + bx + c = 0$ n’a aucune solution rationnelle.

  1. Supposons qu’elle ait une solution $x = \dfrac{p}{q}$, où $p$ et $q$ sont des entiers, $q \neq 0$, et la fraction est irréductible (donc $p$ et $q$ ne sont pas tous les deux pairs). Montrer que $ap^2 + bpq + cq^2 = 0$.
  2. En étudiant la parité de $ap^2 + bpq + cq^2$ selon la parité de $p$ et de $q$, aboutir à une contradiction.
  3. En déduire que les solutions de $x^2 + x - 1 = 0$ sont irrationnelles, puis que $\sqrt{5}$ est irrationnel.
  4. L’équation $x^2 + 3x + 2 = 0$ a des solutions entières. Pourquoi cela ne contredit-il pas le résultat ?

  **Partie B. Le principe des tiroirs**

  5. On range $n + 1$ objets dans $n$ tiroirs. Montrer par l’absurde qu’un tiroir contient au moins deux objets.
  6. Montrer que, dans un groupe de $13$ personnes, deux sont nées le même mois.
  7. Montrer que, parmi $6$ entiers quelconques, il y en a deux dont la différence est divisible par $5$.
  8. On place $5$ points dans un carré de côté $2$. Montrer que deux d’entre eux sont à une distance inférieure ou égale à $\sqrt{2}$.

  **Partie C. Pas de plus grand élément**

  9. Montrer par l’absurde qu’il n’existe pas de plus grand nombre rationnel strictement inférieur à $1$.

indices:
  - |
    Question 1 : remplace $x$ par $\dfrac{p}{q}$ et multiplie par $q^2$. Question 2 : il reste trois cas ($p$ et $q$ impairs ; $p$ pair et $q$ impair ; $p$ impair et $q$ pair), et dans chacun la somme est impaire. Question 3 : les solutions sont $\dfrac{-1 \pm \sqrt{5}}{2}$.
  - |
    Question 7 : les tiroirs sont les restes possibles dans la division par $5$. Question 8 : découpe le carré en quatre carrés de côté $1$. Question 9 : si $r$ était le plus grand, regarde $\dfrac{r + 1}{2}$.

correction: |
  > **1. Démarche.** On remplace $x$ par $\dfrac{p}{q}$ et on chasse les dénominateurs.

  $a\dfrac{p^2}{q^2} + b\dfrac{p}{q} + c = 0$ ; en multipliant par $q^2 \neq 0$ : $ap^2 + bpq + cq^2 = 0$.

  > **2. Démarche.** Trois cas sont possibles, puisque $p$ et $q$ ne sont pas tous les deux pairs ; dans chacun, on montre que la somme est impaire, donc non nulle.

  **Étape 1 : les règles de parité.** Rappelons que $a$, $b$, $c$ sont impairs, qu’un produit est impair si et seulement si tous ses facteurs le sont, et qu’une somme de trois termes dont un seul ou les trois sont impairs est impaire.

  **Étape 2 : les trois cas possibles.** La fraction est irréductible, donc $p$ et $q$ ne sont pas tous les deux pairs.

  - $p$ et $q$ impairs : $ap^2$, $bpq$, $cq^2$ sont tous impairs ; la somme de trois impairs est impaire.
  - $p$ pair, $q$ impair : $ap^2$ et $bpq$ sont pairs, $cq^2$ est impair ; la somme est impaire.
  - $p$ impair, $q$ pair : $ap^2$ est impair, $bpq$ et $cq^2$ sont pairs ; la somme est impaire.

  **Étape 3 : contradiction.** Dans tous les cas, $ap^2 + bpq + cq^2$ est impair, donc différent de $0$. Or il vaut $0$ d’après la question 1 : c’est absurde.

  **Conclusion.** L’équation $ax^2 + bx + c = 0$ n’a pas de solution rationnelle.

  > **3. Démarche.** On applique la partie A avec $a = 1$, $b = 1$, $c = -1$, puis on raisonne encore par l’absurde.

  Les coefficients $1$, $1$ et $-1$ sont impairs : les solutions $\dfrac{-1 - \sqrt{5}}{2}$ et $\dfrac{-1 + \sqrt{5}}{2}$ sont irrationnelles. Si $\sqrt{5}$ était rationnel, $\dfrac{-1 + \sqrt{5}}{2}$ le serait aussi (sommes et quotients de rationnels sont rationnels) : c’est absurde. Donc $\sqrt{5}$ est irrationnel.

  > **4. Démarche.** On vérifie les hypothèses du résultat.

  Le coefficient $b = 3$ est impair, mais $c = 2$ est pair : l’hypothèse « $a$, $b$, $c$ impairs » n’est pas vérifiée, donc le résultat ne s’applique pas. (Ses solutions sont $-1$ et $-2$.)

  > **5. Démarche.** On suppose que chaque tiroir contient au plus un objet.

  Si chaque tiroir contenait au plus un objet, il y aurait au plus $n$ objets en tout, et non $n + 1$ : c’est absurde.

  > **6. Démarche.** Les tiroirs sont les mois, les objets sont les personnes.

  $13$ personnes réparties dans $12$ mois : d’après la question 5, un mois contient au moins deux personnes.

  > **7. Démarche.** Les tiroirs sont les restes dans la division par $5$.

  Il y a $5$ restes possibles ($0$, $1$, $2$, $3$, $4$) pour $6$ entiers : deux entiers $m$ et $m'$ ont le même reste, $m = 5k + s$ et $m' = 5k' + s$. Leur différence $m - m' = 5(k - k')$ est divisible par $5$.

  > **8. Démarche.** On découpe le carré en quatre tiroirs dont la plus grande distance intérieure est la diagonale.

  On découpe le carré en quatre carrés de côté $1$ (en comptant leurs bords). Avec $5$ points pour $4$ petits carrés, deux points sont dans un même petit carré. Leur distance est au plus la diagonale de ce carré, $\sqrt{1^2 + 1^2} = \sqrt{2}$.

  > **9. Démarche.** On suppose qu’un tel plus grand nombre existe, et on en fabrique un plus grand.

  **Étape 1 : supposition.** On suppose, par l’absurde, qu’il existe un plus grand rationnel strictement inférieur à $1$, et on le note $r$. On pose $s = \dfrac{r + 1}{2}$, le milieu de $r$ et de $1$.

  **Étape 2 : $s$ est rationnel.** $r + 1$ est rationnel, donc sa moitié aussi.

  **Étape 3 : $s$ est plus grand que $r$ et plus petit que $1$.** Comme $r < 1$ :

  $$
  r = \frac{r + r}{2} < \frac{r + 1}{2} = s,
  $$

  $$
  s = \frac{r + 1}{2} < \frac{1 + 1}{2} = 1.
  $$

  **Conclusion.** $s$ est un rationnel strictement inférieur à $1$ et strictement plus grand que $r$ : cela contredit la définition de $r$. Il n’existe donc pas de plus grand rationnel strictement inférieur à $1$.

  **À retenir.** Le raisonnement par l’absurde est l’outil naturel pour démontrer qu’un objet **n’existe pas** (une solution rationnelle, un plus grand élément) ou qu’une situation est **inévitable** (deux objets dans un même tiroir).
---
