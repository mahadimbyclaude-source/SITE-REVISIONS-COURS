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

  **Étape 1 : règles utilisées.** Le conjugué d’une somme est la somme des conjugués, le conjugué d’un produit est le produit des conjugués, et $\overline{z^k} = \overline{z}^{\,k}$. Chaque $a_k$ est réel, donc $\overline{a_k} = a_k$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \overline{P(z)} &= \overline{\sum_{k=0}^{n} a_k z^k} \\
  &= \sum_{k=0}^{n} \overline{a_k} \times \overline{z^k} \\
  &= \sum_{k=0}^{n} a_k\,\overline{z}^{\,k} \\
  &= P\left(\overline{z}\right).
  \end{aligned}
  $$

  **Conclusion.** Pour tout $z \in \C$, $P\left(\overline{z}\right) = \overline{P(z)}$.

  > **2. Démarche.** On applique l’égalité précédente en $z_0$.

  Soit $z_0$ une racine de $P$ : $P(z_0) = 0$. D’après la question 1 :

  $$
  \begin{aligned}
  P\left(\overline{z_0}\right) &= \overline{P(z_0)} \\
  &= \overline{0} \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** $\overline{z_0}$ est aussi une racine de $P$.

  **Partie B.**

  > **3. Démarche.** On calcule les puissances de $2\mathrm{i}$ puis $P(2\mathrm{i})$ ; la partie A donne une seconde racine.

  **Étape 1 : puissances de $2\mathrm{i}$.** $(2\mathrm{i})^2 = -4$, $(2\mathrm{i})^3 = -8\mathrm{i}$ et $(2\mathrm{i})^4 = 16$.

  **Étape 2 : calcul de $P(2\mathrm{i})$.**

  $$
  \begin{aligned}
  P(2\mathrm{i}) &= 16 - 2 \times (-8\mathrm{i}) + 6 \times (-4) - 8 \times 2\mathrm{i} + 8 \\
  &= 16 + 16\mathrm{i} - 24 - 16\mathrm{i} + 8 \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** $2\mathrm{i}$ est une racine de $P$. Les coefficients de $P$ sont réels : d’après la partie A, son conjugué $-2\mathrm{i}$ est aussi une racine.

  > **4. Démarche.** On factorise d’abord par $z - 2\mathrm{i}$, puis le quotient s’annule en $-2\mathrm{i}$, ce qui permet de factoriser encore par $z + 2\mathrm{i}$. On identifie ensuite les coefficients.

  **Étape 1 : factorisation par $z^2 + 4$.** $P(2\mathrm{i}) = 0$, donc $P(z) = (z - 2\mathrm{i})Q(z)$, avec $Q$ de degré $3$. De plus $P(-2\mathrm{i}) = 0$ s’écrit $-4\mathrm{i} \times Q(-2\mathrm{i}) = 0$, donc $Q(-2\mathrm{i}) = 0$ et $Q(z) = (z + 2\mathrm{i})R(z)$, avec $R$ de degré $2$. Donc :

  $$
  \begin{aligned}
  P(z) &= (z - 2\mathrm{i})(z + 2\mathrm{i})R(z) \\
  &= \left(z^2 + 4\right)R(z).
  \end{aligned}
  $$

  **Étape 2 : développement.** Le coefficient de $z^4$ dans $P$ est $1$, donc $R(z) = z^2 + \alpha z + \beta$ :

  $$
  \begin{aligned}
  &\ \left(z^2 + 4\right)\left(z^2 + \alpha z + \beta\right) \\
  =&\ z^4 + \alpha z^3 + (\beta + 4)z^2 + 4\alpha z + 4\beta.
  \end{aligned}
  $$

  **Étape 3 : identification.**

  $$
  \begin{cases} \alpha = -2 \\ \beta + 4 = 6 \\ 4\alpha = -8 \\ 4\beta = 8 \end{cases}
  \iff
  \begin{cases} \alpha = -2 \\ \beta = 2 \end{cases}
  $$

  Les quatre équations sont cohérentes.

  **Conclusion.** $P(z) = \left(z^2 + 4\right)\left(z^2 - 2z + 2\right)$.

  > **5. Démarche.** Produit nul ; le second facteur se traite avec le discriminant.

  **Étape 1 : premier facteur.** $z^2 + 4 = 0 \iff z^2 = (2\mathrm{i})^2 \iff z = 2\mathrm{i} \ \text{ou}\ z = -2\mathrm{i}$.

  **Étape 2 : second facteur.** Pour $z^2 - 2z + 2$, $\Delta = 4 - 8 = -4 < 0$ et $\sqrt{-\Delta} = 2$. Les racines sont $\dfrac{2 + 2\mathrm{i}}{2} = 1 + \mathrm{i}$ et $\dfrac{2 - 2\mathrm{i}}{2} = 1 - \mathrm{i}$.

  **Conclusion.** L’équation $P(z) = 0$ a quatre solutions : $2\mathrm{i}$, $-2\mathrm{i}$, $1 + \mathrm{i}$ et $1 - \mathrm{i}$.

  > **6. Démarche.** On calcule directement, en regroupant les conjugués deux par deux.

  **Étape 1 : somme.** $2\mathrm{i} - 2\mathrm{i} + (1 + \mathrm{i}) + (1 - \mathrm{i}) = 2$.

  **Étape 2 : produit.** On regroupe les conjugués :

  $$
  \begin{aligned}
  (2\mathrm{i})(-2\mathrm{i}) \times (1 + \mathrm{i})(1 - \mathrm{i}) &= 4 \times 2 \\
  &= 8.
  \end{aligned}
  $$

  **Étape 3 : comparaison.** Le coefficient de $z^3$ est $-2$ : c’est l’opposé de la somme. Le terme constant est $8$ : c’est le produit.

  **Conclusion.** C’est l’analogue, en degré $4$, des formules « somme et produit » du second degré. En effet, si l’on développe $(z - z_1)(z - z_2)(z - z_3)(z - z_4)$, le coefficient de $z^3$ est $-(z_1 + z_2 + z_3 + z_4)$ et le terme constant est $z_1 z_2 z_3 z_4$.

  > **7. Démarche.** Un polynôme de degré $4$ a au plus $4$ racines : on les connaît toutes, et aucune n’est réelle. Ensuite, on utilise la forme factorisée pour le signe.

  **Étape 1 : solutions réelles.** On connaît toutes les solutions de $P(z) = 0$ : les quatre ont une partie imaginaire non nulle. L’équation $P(x) = 0$ n’a donc aucune solution réelle.

  **Étape 2 : signe.** Pour tout réel $x$ :

  - $x^2 + 4 \geq 4 > 0$ ;
  - $x^2 - 2x + 2 = (x - 1)^2 + 1 \geq 1 > 0$.

  **Conclusion.** Pour tout réel $x$, $P(x) = \left(x^2 + 4\right)\left(x^2 - 2x + 2\right) > 0$, comme produit de deux nombres strictement positifs.

  **À retenir.** Pour un polynôme à coefficients **réels**, les racines non réelles vont par paires de conjugués : connaître $z_0$ donne $\overline{z_0}$, et $(z - z_0)\left(z - \overline{z_0}\right) = z^2 - 2\operatorname{Re}(z_0)z + |z_0|^2$ est un trinôme à coefficients réels.
---
