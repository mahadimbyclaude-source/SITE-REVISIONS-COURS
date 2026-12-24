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

  **Étape 1 : loi.** $X_i$ vaut $1$ si le lancer donne $6$, avec la probabilité $\dfrac{1}{6}$, et $0$ sinon : $X_i$ suit la loi de Bernoulli de paramètre $\dfrac{1}{6}$.

  **Étape 2 : espérance et variance.**

  $$
  \begin{aligned}
  E(X_i) &= p = \frac{1}{6} \\
  V(X_i) &= p(1 - p) = \frac{1}{6} \times \frac{5}{6} = \frac{5}{36}
  \end{aligned}
  $$

  > **2. Démarche.** On écrit le compteur comme une somme, puis linéarité de l’espérance (toujours) et additivité des variances (grâce à l’indépendance des lancers).

  **Étape 1 : décomposition.** Chaque $6$ obtenu ajoute $1$ au total, donc $X = X_1 + X_2 + \dots + X_{60}$.

  **Étape 2 : espérance.** Par linéarité (toujours vraie) :

  $$
  E(X) = 60 \times \frac{1}{6} = 10.
  $$

  **Étape 3 : variance.** Les lancers sont indépendants, donc les $X_i$ aussi. Leurs variances s’ajoutent :

  $$
  V(X) = 60 \times \frac{5}{36} = \frac{25}{3} \approx 8{,}33.
  $$

  > **3. Démarche.** On reconnaît un schéma de Bernoulli et on compare avec $np$ et $np(1 - p)$.

  **Étape 1 : loi.** On répète $60$ fois, de façon identique et indépendante, une épreuve de Bernoulli de succès « obtenir $6$ ». $X$ compte les succès : $X$ suit la loi $\mathcal{B}\left(60\,;\,\dfrac{1}{6}\right)$.

  **Étape 2 : formules de la loi binomiale.**

  $$
  \begin{aligned}
  np &= 60 \times \frac{1}{6} = 10 \\
  np(1 - p) &= 10 \times \frac{5}{6} = \frac{25}{3}
  \end{aligned}
  $$

  On retrouve les résultats de la question 2.

  **Conclusion.** $\sigma(X) = \sqrt{\dfrac{25}{3}} \approx 2{,}89$.

  > **4. Démarche.** $X$ et $Y$ sont indépendantes : on additionne espérances et variances. Puis on interprète $X + Y$ comme un nombre de succès.

  **4.a.** $Y$ suit la loi $\mathcal{B}\left(40\,;\,\dfrac{1}{6}\right)$, donc $E(Y) = \dfrac{40}{6}$ et $V(Y) = 40 \times \dfrac{5}{36}$. $X$ et $Y$ sont indépendantes :

  $$
  \begin{aligned}
  E(X + Y) &= \frac{60}{6} + \frac{40}{6} \\
  &= \frac{100}{6} \\
  &= \frac{50}{3} \\
  V(X + Y) &= (60 + 40) \times \frac{5}{36} \\
  &= \frac{500}{36} \\
  &= \frac{125}{9}
  \end{aligned}
  $$

  **4.b.** $X + Y$ compte les $6$ obtenus en $100$ lancers identiques et indépendants : $X + Y$ suit la loi $\mathcal{B}\left(100\,;\,\dfrac{1}{6}\right)$. Son espérance est $100 \times \dfrac{1}{6} = \dfrac{50}{3}$, et sa variance est $100 \times \dfrac{1}{6} \times \dfrac{5}{6} = \dfrac{125}{9}$ : c’est cohérent.

  **À retenir.** Une variable binomiale est la somme de $n$ variables de Bernoulli indépendantes : c’est ce qui donne $E(X) = np$ et $V(X) = np(1 - p)$. La somme de deux binomiales indépendantes de même paramètre $p$ est encore binomiale.
---
