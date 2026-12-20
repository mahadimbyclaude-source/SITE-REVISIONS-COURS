---
titre: Un polynôme de degré 4 à coefficients réels
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-complexes-algebrique
ordre: 4

enonce: |
  **Partie A. Un résultat général.** Soit $P(z) = a_n z^n + \cdots + a_1 z + a_0$ un polynôme dont tous les coefficients $a_0, a_1, \dots, a_n$ sont **réels**.

  1. Montrer que, pour tout $z \in \C$, $P\left(\overline{z}\right) = \overline{P(z)}$.
  2. En déduire que si $z_0$ est une racine de $P$, alors $\overline{z_0}$ est aussi une racine de $P$.

  **Partie B. Application.** On considère $P(z) = z^4 - 2z^3 + 6z^2 - 8z + 8$.

  3. Vérifier que $2\mathrm{i}$ est une racine de $P$. Donner, sans calcul, une autre racine de $P$.
  4. En déduire que $P(z)$ se factorise par $z^2 + 4$, puis déterminer les réels $\alpha$ et $\beta$ tels que $P(z) = \left(z^2 + 4\right)\left(z^2 + \alpha z + \beta\right)$.
  5. Résoudre dans $\C$ l’équation $P(z) = 0$.
  6. Calculer la somme et le produit des quatre racines. Les comparer à des coefficients de $P$.
  7. L’équation $P(x) = 0$ a-t-elle des solutions réelles ? En déduire le signe de $P(x)$ pour $x$ réel.

indices:
  - |
    Pour la partie A, utilise $\overline{z + z'} = \overline{z} + \overline{z'}$, $\overline{z^k} = \overline{z}^{\,k}$, et le fait qu’un réel est égal à son conjugué.
  - |
    Pour la question 4, si $2\mathrm{i}$ et $-2\mathrm{i}$ sont racines, $P(z)$ se factorise par $(z - 2\mathrm{i})(z + 2\mathrm{i}) = z^2 + 4$. Développe ensuite $\left(z^2 + 4\right)\left(z^2 + \alpha z + \beta\right)$ et identifie.
  - |
    Pour la question 7, une racine réelle serait l’une des quatre racines trouvées. Le signe d’un polynôme continu qui ne s’annule pas sur $\R$ est constant : calcule $P(0)$.

correction: |
  **Partie A.**

  > **1. Démarche.** On calcule $\overline{P(z)}$ avec les règles du conjugué, terme par terme. Le point clé est que chaque coefficient $a_k$, étant réel, est égal à son conjugué.

  $$
  \overline{P(z)} = \overline{\sum_{k=0}^{n} a_k z^k} = \sum_{k=0}^{n} \overline{a_k}\;\overline{z^k} = \sum_{k=0}^{n} a_k\,\overline{z}^{\,k} = P\left(\overline{z}\right).
  $$

  > **2. Démarche.** On applique l’égalité précédente en $z_0$.

  Si $P(z_0) = 0$, alors $P\left(\overline{z_0}\right) = \overline{P(z_0)} = \overline{0} = 0$ : $\overline{z_0}$ est racine de $P$.

  **Partie B.**

  > **3. Démarche.** On calcule les puissances de $2\mathrm{i}$ puis $P(2\mathrm{i})$ ; la partie A donne une seconde racine.

  $(2\mathrm{i})^2 = -4$, $(2\mathrm{i})^3 = -8\mathrm{i}$, $(2\mathrm{i})^4 = 16$. Donc

  $$
  P(2\mathrm{i}) = 16 - 2(-8\mathrm{i}) + 6(-4) - 8(2\mathrm{i}) + 8 = 16 + 16\mathrm{i} - 24 - 16\mathrm{i} + 8 = 0.
  $$

  Les coefficients de $P$ sont réels, donc d’après la partie A, $\overline{2\mathrm{i}} = -2\mathrm{i}$ est aussi une racine.

  > **4. Démarche.** On factorise d’abord par $z - 2\mathrm{i}$, puis le quotient s’annule en $-2\mathrm{i}$, ce qui permet de factoriser encore par $z + 2\mathrm{i}$. On identifie ensuite les coefficients.

  Comme $P(2\mathrm{i}) = 0$, $P(z) = (z - 2\mathrm{i})Q(z)$ avec $Q$ de degré $3$. Comme $P(-2\mathrm{i}) = 0$ et $-2\mathrm{i} - 2\mathrm{i} = -4\mathrm{i} \neq 0$, on a $Q(-2\mathrm{i}) = 0$, donc $Q(z) = (z + 2\mathrm{i})R(z)$ avec $R$ de degré $2$. Ainsi $P(z) = (z - 2\mathrm{i})(z + 2\mathrm{i})R(z) = \left(z^2 + 4\right)R(z)$.

  En écrivant $R(z) = z^2 + \alpha z + \beta$ (le coefficient de $z^4$ dans $P$ vaut $1$) :

  $$
  \left(z^2 + 4\right)\left(z^2 + \alpha z + \beta\right) = z^4 + \alpha z^3 + (\beta + 4)z^2 + 4\alpha z + 4\beta.
  $$

  Par identification des coefficients de $z^3$, $z^2$, $z$ et du terme constant :

  $$
  \begin{cases} \alpha = -2 \\ \beta + 4 = 6 \\ 4\alpha = -8 \\ 4\beta = 8 \end{cases}
  \iff
  \begin{cases} \alpha = -2 \\ \beta = 2 \end{cases}
  $$

  Les quatre équations sont cohérentes : la troisième redonne $\alpha = -2$ et la quatrième $\beta = 2$.

  Donc $P(z) = \left(z^2 + 4\right)\left(z^2 - 2z + 2\right)$.

  > **5. Démarche.** Produit nul ; le second facteur se traite avec le discriminant.

  $z^2 + 4 = 0 \iff z = 2\mathrm{i}$ ou $z = -2\mathrm{i}$. Pour $z^2 - 2z + 2$ : $\Delta = 4 - 8 = -4$, d’où $z = 1 + \mathrm{i}$ ou $z = 1 - \mathrm{i}$.

  L’équation $P(z) = 0$ a quatre solutions : $2\mathrm{i}$, $-2\mathrm{i}$, $1 + \mathrm{i}$ et $1 - \mathrm{i}$.

  > **6. Démarche.** On calcule directement, en regroupant les conjugués deux par deux.

  Somme : $2\mathrm{i} - 2\mathrm{i} + (1 + \mathrm{i}) + (1 - \mathrm{i}) = 2$. Produit : $(2\mathrm{i})(-2\mathrm{i}) \times (1 + \mathrm{i})(1 - \mathrm{i}) = 4 \times 2 = 8$.

  La somme $2$ est l’opposé du coefficient de $z^3$ (qui vaut $-2$), et le produit $8$ est le coefficient constant. C’est l’analogue, en degré $4$, des formules « somme et produit » du second degré : en développant $(z - z_1)(z - z_2)(z - z_3)(z - z_4)$, le coefficient de $z^3$ vaut $-(z_1 + z_2 + z_3 + z_4)$ et le terme constant vaut $z_1 z_2 z_3 z_4$.

  > **7. Démarche.** Un polynôme de degré $4$ a au plus $4$ racines : on les connaît toutes, et aucune n’est réelle. Ensuite, on utilise la forme factorisée pour le signe.

  Les quatre racines de $P$ ont une partie imaginaire non nulle : $P(x) = 0$ n’a aucune solution réelle.

  Pour $x$ réel, $x^2 + 4 > 0$ et $x^2 - 2x + 2 = (x - 1)^2 + 1 > 0$, donc $P(x) = \left(x^2 + 4\right)\left(x^2 - 2x + 2\right) > 0$.

  Conclusion : les solutions de $P(z) = 0$ sont $\pm 2\mathrm{i}$ et $1 \pm \mathrm{i}$, et $P(x) > 0$ pour tout réel $x$.

  **À retenir.** Pour un polynôme à coefficients **réels**, les racines non réelles vont par paires de conjugués : connaître $z_0$ donne $\overline{z_0}$, et $(z - z_0)\left(z - \overline{z_0}\right) = z^2 - 2\operatorname{Re}(z_0)z + |z_0|^2$ est un trinôme à coefficients réels.
---
