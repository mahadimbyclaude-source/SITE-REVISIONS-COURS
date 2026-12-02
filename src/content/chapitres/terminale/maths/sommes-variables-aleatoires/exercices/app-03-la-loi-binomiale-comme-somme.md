---
titre: La loi binomiale vue comme une somme
type: application
notion: Application à la loi binomiale
difficulte: Moyen
ordre: 3

enonce: |
  On lance $60$ fois un dé équilibré. Pour $i$ allant de $1$ à $60$, on note $X_i$ la variable qui vaut $1$ si le $i$-ème lancer donne $6$, et $0$ sinon. On note $X$ le nombre de $6$ obtenus.

  1. Quelle est la loi de chaque $X_i$ ? Donner $E(X_i)$ et $V(X_i)$.
  2. Exprimer $X$ en fonction des $X_i$. En déduire $E(X)$ et $V(X)$, en justifiant soigneusement.
  3. Quelle est la loi de $X$ ? Vérifier que les résultats de la question 2 sont cohérents avec les formules de la loi binomiale. Calculer $\sigma(X)$ au centième.
  4. Une seconde personne lance $40$ fois un autre dé équilibré ; on note $Y$ son nombre de $6$. Les deux séries de lancers sont indépendantes.
     1. Calculer $E(X + Y)$ et $V(X + Y)$.
     2. Sans calcul, quelle est la loi de $X + Y$ ? Vérifier la cohérence avec la question précédente.

indices:
  - |
    Chaque lancer est une épreuve de Bernoulli de paramètre $\dfrac{1}{6}$. Chaque $6$ ajoute $1$ au compteur : $X = X_1 + \dots + X_{60}$.
  - |
    Les lancers sont indépendants, donc les $X_i$ aussi : on peut additionner les variances. Pour la question 4, $X + Y$ compte les $6$ obtenus sur l’ensemble des $100$ lancers.

correction: |
  > **1. Démarche.** $X_i$ ne prend que les valeurs $0$ et $1$ : c’est une variable de Bernoulli.

  $X_i$ suit la loi de Bernoulli de paramètre $\dfrac{1}{6}$ : $E(X_i) = \dfrac{1}{6}$ et $V(X_i) = \dfrac{1}{6} \times \dfrac{5}{6} = \dfrac{5}{36}$.

  > **2. Démarche.** On écrit le compteur comme une somme, puis linéarité de l’espérance (toujours) et additivité des variances (grâce à l’indépendance des lancers).

  $X = X_1 + X_2 + \dots + X_{60}$. Par linéarité, $E(X) = 60 \times \dfrac{1}{6} = 10$. Les lancers étant indépendants, les variables $X_i$ le sont aussi, donc $V(X) = 60 \times \dfrac{5}{36} = \dfrac{25}{3} \approx 8,33$.

  > **3. Démarche.** On reconnaît un schéma de Bernoulli et on compare avec $np$ et $np(1 - p)$.

  $X$ suit $\mathcal{B}\left(60\,;\,\dfrac{1}{6}\right)$ : $np = 10$ et $np(1 - p) = 60 \times \dfrac{1}{6} \times \dfrac{5}{6} = \dfrac{25}{3}$. C’est cohérent. $\sigma(X) = \sqrt{\dfrac{25}{3}} \approx 2,89$.

  > **4. Démarche.** $X$ et $Y$ sont indépendantes : on additionne espérances et variances. Puis on interprète $X + Y$ comme un nombre de succès.

  1. $E(Y) = \dfrac{40}{6}$ et $V(Y) = 40 \times \dfrac{5}{36}$, donc $E(X + Y) = \dfrac{100}{6} = \dfrac{50}{3}$ et $V(X + Y) = 100 \times \dfrac{5}{36} = \dfrac{125}{9}$.
  2. $X + Y$ compte les succès dans $100$ épreuves de Bernoulli identiques et indépendantes de paramètre $\dfrac{1}{6}$ : $X + Y$ suit $\mathcal{B}\left(100\,;\,\dfrac{1}{6}\right)$, d’espérance $\dfrac{100}{6}$ et de variance $100 \times \dfrac{1}{6} \times \dfrac{5}{6}$. C’est cohérent.

  **À retenir.** Une variable binomiale est la somme de $n$ variables de Bernoulli indépendantes : c’est ce qui donne $E(X) = np$ et $V(X) = np(1 - p)$. La somme de deux binomiales indépendantes de même paramètre $p$ est encore binomiale.
---
