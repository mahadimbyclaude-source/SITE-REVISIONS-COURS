---
titre: Dépister en regroupant les échantillons
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - loi-binomiale
  - derivation-convexite
ordre: 4

enonce: |
  Une maladie touche $2$ % d’une population. Pour dépister $100$ personnes, un laboratoire peut faire un test par personne ($100$ tests), ou utiliser la méthode des **tests groupés** :

  - on répartit les $100$ personnes en $10$ groupes de $10$, et l’on teste un mélange des $10$ prélèvements de chaque groupe ;
  - si le test d’un groupe est négatif, les $10$ personnes sont déclarées saines ;
  - s’il est positif, on teste ensuite séparément chacune des $10$ personnes du groupe.

  On suppose que les personnes sont malades indépendamment les unes des autres, et que le test d’un mélange est positif si et seulement si au moins une personne du groupe est malade.

  1. Montrer que la probabilité qu’un groupe de $10$ personnes ait un test positif est $q = 1 - 0,98^{10}$. En donner une valeur approchée au millième.
  2. On note $Y$ le nombre de groupes positifs parmi les $10$. Quelle est la loi de $Y$ ? Calculer $E(Y)$.
  3. On note $T$ le nombre total de tests effectués. Montrer que $T = 10 + 10Y$, puis calculer $E(T)$. Comparer avec $100$.
  4. Calculer la probabilité que la méthode demande plus de $40$ tests, sachant que $P(Y \leq 2) \approx 0,7287$ et $P(Y \leq 3) \approx 0,9072$.
  5. On fait maintenant des groupes de $k$ personnes (avec $k$ entier, $2 \leq k \leq 20$). On admet que le nombre moyen de tests **par personne** est alors $f(k) = \dfrac{1}{k} + 1 - 0,98^k$.
     1. Retrouver $f(10)$ à partir de la question 3.
     2. On considère la fonction $g$ définie sur $\interff{2}{20}$ par $g(x) = \dfrac{1}{x} + 1 - 0,98^x$. Montrer que $g'(x) = -\dfrac{1}{x^2} - \ln(0,98)\,0,98^x$.
     3. On donne $f(7) \approx 0,2747$, $f(8) \approx 0,2742$ et $f(9) \approx 0,2774$. Quelle taille de groupe conseiller ? Combien de tests faut-il alors en moyenne pour $100$ personnes ?

indices:
  - |
    Un groupe est négatif si ses $10$ personnes sont saines : probabilité $0,98^{10}$ par indépendance. Chaque groupe est positif ou non, indépendamment des autres groupes : $Y$ suit une loi binomiale.
  - |
    Question 3 : $10$ tests de groupes, puis $10$ tests individuels pour chaque groupe positif. Question 5.b : la dérivée de $x \mapsto 0,98^x = \mathrm{e}^{x\ln 0,98}$ est $x \mapsto \ln(0,98)\,0,98^x$.

correction: |
  > **1. Démarche.** On passe par le contraire : le test est négatif quand les $10$ personnes sont saines, ce qui a la probabilité $0,98^{10}$ par indépendance.

  $q = 1 - 0,98^{10} \approx 1 - 0,817 = 0,183$.

  > **2. Démarche.** Les $10$ groupes sont formés de personnes différentes, donc indépendants ; chacun est positif avec la probabilité $q$.

  $Y$ compte les « succès » (groupe positif) dans $10$ épreuves de Bernoulli identiques et indépendantes de paramètre $q$ : $Y$ suit $\mathcal{B}(10\,;\,q)$, et $E(Y) = 10q \approx 1,83$.

  > **3. Démarche.** On compte les tests : un par groupe, puis dix par groupe positif. Linéarité de l’espérance.

  $T = 10 + 10Y$, donc $E(T) = 10 + 10E(Y) = 10 + 100q \approx 28,3$. En moyenne, la méthode demande environ $28$ tests au lieu de $100$ : une économie de plus de $70$ %.

  > **4. Démarche.** On traduit « plus de $40$ tests » en un événement sur $Y$.

  $T > 40 \iff 10 + 10Y > 40 \iff Y > 3 \iff Y \geq 4$. Donc $P(T > 40) = 1 - P(Y \leq 3) \approx 1 - 0,9072 = 0,0928$.

  > **5.a. Démarche.** On divise le nombre moyen de tests par le nombre de personnes.

  $\dfrac{E(T)}{100} = \dfrac{10 + 100q}{100} = \dfrac{1}{10} + q = \dfrac{1}{10} + 1 - 0,98^{10} = f(10)$.

  > **5.b. Démarche.** On écrit $0,98^x = \mathrm{e}^{x\ln 0,98}$ et on dérive terme à terme.

  $g'(x) = -\dfrac{1}{x^2} - \ln(0,98)\,\mathrm{e}^{x\ln 0,98} = -\dfrac{1}{x^2} - \ln(0,98)\,0,98^x$. (Le premier terme est négatif, le second positif, car $\ln 0,98 < 0$ : il y a une compétition entre le gain des grands groupes et le risque qu’ils soient positifs.)

  > **5.c. Démarche.** On compare les valeurs données : la plus petite donne le nombre moyen de tests minimal.

  La plus petite valeur est $f(8) \approx 0,2742$ : on conseille des groupes de $8$ personnes. Il faut alors en moyenne $100 \times 0,2742 \approx 27,4$ tests pour $100$ personnes.

  **À retenir.** Une loi binomiale peut compter des groupes plutôt que des individus : ici, chaque groupe est positif avec la probabilité $1 - (1 - p)^k$. Le nombre de tests est une fonction affine de cette variable, et son espérance se calcule par linéarité.
---
