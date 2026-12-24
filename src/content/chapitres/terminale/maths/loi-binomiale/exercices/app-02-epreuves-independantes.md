---
titre: Deux urnes et trois dés
type: application
notion: Épreuves indépendantes et loi de Bernoulli
difficulte: Facile
ordre: 2

enonce: |
  1. L’urne $U_1$ contient $3$ boules rouges et $2$ noires ; l’urne $U_2$ contient $1$ boule rouge et $4$ noires. On tire au hasard une boule dans chaque urne, de façon indépendante.
     1. Représenter la situation par un arbre pondéré.
     2. Calculer la probabilité d’obtenir deux boules rouges.
     3. Calculer la probabilité d’obtenir deux boules de la même couleur.
     4. Calculer la probabilité d’obtenir au moins une boule rouge.
  2. On lance trois fois un dé équilibré.
     1. Quelle est la probabilité d’obtenir trois $6$ ?
     2. Quelle est la probabilité de n’obtenir aucun $6$ ? Au moins un $6$ ?
  3. On lance un dé et l’on considère comme succès l’événement « obtenir un multiple de $3$ ». Justifier qu’il s’agit d’une épreuve de Bernoulli et donner son paramètre, puis l’espérance et la variance de la variable de Bernoulli associée.

indices:
  - |
    Les tirages sont indépendants : la probabilité d’une issue est le produit des probabilités le long du chemin. « Même couleur » regroupe deux chemins : on additionne leurs probabilités.
  - |
    « Au moins une rouge » est le contraire de « deux noires ». Pour une loi de Bernoulli de paramètre $p$ : $E = p$ et $V = p(1 - p)$.

correction: |
  > **1. Démarche.** Deux épreuves indépendantes : on construit l’arbre (urne $U_1$, puis urne $U_2$), et on multiplie les probabilités le long des chemins.

  **1.a.** Le résultat du premier tirage ne change pas le second : les branches du second niveau portent toujours $\dfrac{1}{5}$ (rouge) et $\dfrac{4}{5}$ (noire).

  $$
  \begin{array}{ccccc}
   & & & \overset{\frac{1}{5}}{\nearrow} & R \\
   & & R & & \\
   & \overset{\frac{3}{5}}{\nearrow} & & \underset{\frac{4}{5}}{\searrow} & N \\
  \bullet & & & & \\
   & \underset{\frac{2}{5}}{\searrow} & & \overset{\frac{1}{5}}{\nearrow} & R \\
   & & N & & \\
   & & & \underset{\frac{4}{5}}{\searrow} & N \\
  \end{array}
  $$

  **1.b.** On multiplie le long du chemin : $P(R\,;\,R) = \dfrac{3}{5} \times \dfrac{1}{5} = \dfrac{3}{25}$.

  **1.c.** Deux chemins conviennent, deux rouges ou deux noires :

  $$
  \begin{aligned}
  P(R\,;\,R) + P(N\,;\,N) &= \frac{3}{25} + \frac{2}{5} \times \frac{4}{5} \\
  &= \frac{3}{25} + \frac{8}{25} \\
  &= \frac{11}{25}.
  \end{aligned}
  $$

  **1.d.** Le contraire de « au moins une rouge » est « deux noires » :

  $$
  1 - P(N\,;\,N) = 1 - \frac{8}{25} = \frac{17}{25}.
  $$

  > **2. Démarche.** Trois lancers indépendants : produit des probabilités. « Au moins un » : complémentaire de « aucun ».

  **2.a.** La probabilité d’un $6$ est $\dfrac{1}{6}$ à chaque lancer, et les lancers sont indépendants : $\left(\dfrac{1}{6}\right)^3 = \dfrac{1}{216}$.

  **2.b.** La probabilité de ne pas obtenir de $6$ à un lancer est $\dfrac{5}{6}$.

  - Aucun $6$ : $\left(\dfrac{5}{6}\right)^3 = \dfrac{125}{216} \approx 0{,}579$.
  - Au moins un $6$ : $1 - \dfrac{125}{216} = \dfrac{91}{216} \approx 0{,}421$.

  > **3. Démarche.** On vérifie qu’il y a deux issues (succès / échec), on calcule la probabilité du succès, puis on applique les formules de la loi de Bernoulli.

  **Étape 1 : deux issues.** On obtient un multiple de $3$ (c’est-à-dire $3$ ou $6$), ou bien on n’en obtient pas. C’est une épreuve de Bernoulli.

  **Étape 2 : paramètre.** Deux faces sur six conviennent : $p = \dfrac{2}{6} = \dfrac{1}{3}$.

  **Étape 3 : espérance et variance.**

  $$
  \begin{aligned}
  E(X) &= p = \frac{1}{3} \\
  V(X) &= p(1 - p) = \frac{1}{3} \times \frac{2}{3} = \frac{2}{9}
  \end{aligned}
  $$

  **Conclusion.** C’est une épreuve de Bernoulli de paramètre $\dfrac{1}{3}$, d’espérance $\dfrac{1}{3}$ et de variance $\dfrac{2}{9}$.

  **À retenir.** Pour des épreuves indépendantes, la probabilité d’une issue est le produit des probabilités de ses résultats. Une épreuve de Bernoulli de paramètre $p$ a une variable associée d’espérance $p$ et de variance $p(1 - p)$.
---
