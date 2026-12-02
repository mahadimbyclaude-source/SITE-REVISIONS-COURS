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

  1. Premier niveau : $R$ avec $\dfrac{3}{5}$, $N$ avec $\dfrac{2}{5}$. Second niveau, depuis chaque nœud : $R$ avec $\dfrac{1}{5}$, $N$ avec $\dfrac{4}{5}$ (le résultat du premier tirage ne change pas le second).
  2. $P(R\,;\,R) = \dfrac{3}{5} \times \dfrac{1}{5} = \dfrac{3}{25}$.
  3. $P(R\,;\,R) + P(N\,;\,N) = \dfrac{3}{25} + \dfrac{2}{5} \times \dfrac{4}{5} = \dfrac{3}{25} + \dfrac{8}{25} = \dfrac{11}{25}$.
  4. $1 - P(N\,;\,N) = 1 - \dfrac{8}{25} = \dfrac{17}{25}$.

  > **2. Démarche.** Trois lancers indépendants : produit des probabilités. « Au moins un » : complémentaire de « aucun ».

  1. $\left(\dfrac{1}{6}\right)^3 = \dfrac{1}{216}$.
  2. $\left(\dfrac{5}{6}\right)^3 = \dfrac{125}{216} \approx 0,579$, donc la probabilité d’au moins un $6$ est $1 - \dfrac{125}{216} = \dfrac{91}{216} \approx 0,421$.

  > **3. Démarche.** On vérifie qu’il y a deux issues (succès / échec), on calcule la probabilité du succès, puis on applique les formules de la loi de Bernoulli.

  L’expérience n’a que deux issues : « multiple de $3$ » (obtenir $3$ ou $6$) ou non. C’est une épreuve de Bernoulli de paramètre $p = \dfrac{2}{6} = \dfrac{1}{3}$. La variable associée $X$ vérifie $E(X) = \dfrac{1}{3}$ et $V(X) = \dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{2}{9}$.

  **À retenir.** Pour des épreuves indépendantes, la probabilité d’une issue est le produit des probabilités de ses résultats. Une épreuve de Bernoulli de paramètre $p$ a une variable associée d’espérance $p$ et de variance $p(1 - p)$.
---
