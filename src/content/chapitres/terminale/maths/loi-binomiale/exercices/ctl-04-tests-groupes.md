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
  > **1. Démarche.** On passe par le contraire : le test est négatif quand les $10$ personnes sont saines, ce qui a la probabilité $0{,}98^{10}$ par indépendance.

  **Étape 1 : événement contraire.** Le test du groupe est négatif si les $10$ personnes sont saines. Chacune est saine avec la probabilité $1 - 0{,}02 = 0{,}98$, et elles sont indépendantes : la probabilité que les $10$ soient saines est $0{,}98^{10}$.

  **Conclusion.** $q = 1 - 0{,}98^{10} \approx 1 - 0{,}817 = 0{,}183$.

  > **2. Démarche.** Les $10$ groupes sont formés de personnes différentes, donc indépendants ; chacun est positif avec la probabilité $q$.

  **Étape 1 : épreuve.** On teste un groupe. Le succès est « le groupe est positif », de probabilité $q$.

  **Étape 2 : répétition.** Les $10$ groupes sont formés de personnes différentes : ils sont indépendants. $Y$ compte les succès.

  **Conclusion.** $Y$ suit la loi $\mathcal{B}(10\,;\,q)$, et $E(Y) = 10q \approx 1{,}83$.

  > **3. Démarche.** On compte les tests : un par groupe, puis dix par groupe positif. Linéarité de l’espérance.

  **Étape 1 : nombre de tests.** On fait $10$ tests de groupe. Puis, pour chacun des $Y$ groupes positifs, on fait $10$ tests individuels. Donc $T = 10 + 10Y$.

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(T) &= 10 + 10E(Y) \\
  &= 10 + 10 \times 10q \\
  &= 10 + 100q \\
  &\approx 28{,}3.
  \end{aligned}
  $$

  **Conclusion.** En moyenne, la méthode demande environ $28$ tests au lieu de $100$ : c’est une économie de plus de $70$ %.

  > **4. Démarche.** On traduit « plus de $40$ tests » en un événement sur $Y$.

  **Étape 1 : traduction.**

  $$
  \begin{aligned}
  T > 40 &\iff 10 + 10Y > 40 \\
  &\iff 10Y > 30 \\
  &\iff Y > 3.
  \end{aligned}
  $$

  **Étape 2 : probabilité.** Le contraire de « $Y > 3$ » est « $Y \leq 3$ » :

  $$
  \begin{aligned}
  P(T > 40) &= 1 - P(Y \leq 3) \approx 1 - 0{,}9072 \\
  &= 0{,}0928.
  \end{aligned}
  $$

  **Conclusion.** La méthode demande plus de $40$ tests dans environ $9$ % des cas.

  > **5.a. Démarche.** On divise le nombre moyen de tests par le nombre de personnes.

  $$
  \begin{aligned}
  \frac{E(T)}{100} &= \frac{10 + 100q}{100} \\
  &= \frac{1}{10} + q \\
  &= \frac{1}{10} + 1 - 0{,}98^{10}.
  \end{aligned}
  $$

  **Conclusion.** C’est bien $f(10)$, qui vaut environ $0{,}283$ test par personne.

  > **5.b. Démarche.** On écrit $0{,}98^x = \mathrm{e}^{x\ln 0{,}98}$ et on dérive terme à terme.

  **Étape 1 : dérivée de $x \mapsto 0{,}98^x$.** On écrit $0{,}98^x = \mathrm{e}^{x\ln 0{,}98}$, de la forme $\mathrm{e}^u$ avec $u'(x) = \ln 0{,}98$. Sa dérivée est $\ln(0{,}98)\,\mathrm{e}^{x\ln 0{,}98} = \ln(0{,}98)\,0{,}98^x$.

  **Étape 2 : dérivée de $g$.** La dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$, et celle de la constante $1$ est $0$.

  **Conclusion.** $g'(x) = -\dfrac{1}{x^2} - \ln(0{,}98)\,0{,}98^x$.

  *Interprétation :* le premier terme est négatif, le second est positif car $\ln 0{,}98 < 0$. Agrandir les groupes fait gagner des tests, mais augmente le risque qu’un groupe soit positif.

  > **5.c. Démarche.** On compare les valeurs données : la plus petite donne le nombre moyen de tests minimal.

  **Étape 1 : comparaison.** $f(8) \approx 0{,}2742$ est plus petit que $f(7) \approx 0{,}2747$ et que $f(9) \approx 0{,}2774$.

  **Étape 2 : nombre moyen de tests.** $100 \times 0{,}2742 = 27{,}42$.

  **Conclusion.** On conseille des groupes de $8$ personnes. Il faut alors en moyenne un peu plus de $27$ tests pour $100$ personnes.

  **À retenir.** Une loi binomiale peut compter des groupes plutôt que des individus : ici, chaque groupe est positif avec la probabilité $1 - (1 - p)^k$. Le nombre de tests est une fonction affine de cette variable, et son espérance se calcule par linéarité.
---
