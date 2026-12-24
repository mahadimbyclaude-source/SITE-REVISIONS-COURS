---
titre: Une aire qui ne dépasse jamais 1
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - calcul-integral
  - derivation-convexite
  - limites-fonctions
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\interfo{0}{+\infty}$ par $f(x) = x\,\mathrm{e}^{-x}$, et $\mathcal{C}_f$ sa courbe dans un repère orthonormé.

  **Partie A. Étude de la fonction**

  1. Montrer que $f'(x) = (1 - x)\,\mathrm{e}^{-x}$ et dresser le tableau de variations de $f$ sur $\interfo{0}{+\infty}$ (on admet que $\lim\limits_{x \to +\infty} f(x) = 0$).
  2. Justifier que $f$ est positive sur $\interfo{0}{+\infty}$.

  **Partie B. Une aire**

  Pour tout réel $\lambda \geq 0$, on note $\mathcal{A}(\lambda)$ l’aire, en u.a., du domaine compris entre $\mathcal{C}_f$, l’axe des abscisses et les droites d’équations $x = 0$ et $x = \lambda$.

  3. Exprimer $\mathcal{A}(\lambda)$ à l’aide d’une intégrale.
  4. Calculer $\mathcal{A}(\lambda)$ à l’aide d’une intégration par parties. Vérifier que $\mathcal{A}(\lambda) = 1 - (\lambda + 1)\,\mathrm{e}^{-\lambda}$.
  5. Déterminer $\lim\limits_{\lambda \to +\infty} \mathcal{A}(\lambda)$ et interpréter graphiquement ce résultat.
  6. À l’aide de la calculatrice, déterminer le plus petit entier $n$ tel que $\mathcal{A}(n) \geq 0,9$.
  7. Calculer la valeur moyenne de $f$ sur $\interff{0}{1}$, et en donner une valeur approchée à $0,01$ près.

indices:
  - |
    Partie A : dérive un produit, et $\mathrm{e}^{-x} > 0$. Partie B : $f$ est positive, donc l’aire est l’intégrale de $f$ entre $0$ et $\lambda$. Pour l’intégration par parties, $u(x) = x$ et $v'(x) = \mathrm{e}^{-x}$.
  - |
    Question 5 : $(\lambda + 1)\mathrm{e}^{-\lambda} = \lambda\,\mathrm{e}^{-\lambda} + \mathrm{e}^{-\lambda}$, et $\lambda\,\mathrm{e}^{-\lambda} = \dfrac{\lambda}{\mathrm{e}^{\lambda}}$ tend vers $0$ par croissances comparées. Question 6 : la fonction $\mathcal{A}$ est croissante ; calcule $\mathcal{A}(3)$ et $\mathcal{A}(4)$.

correction: |
  > **1. Démarche.** On dérive le produit $u v$ avec $u(x) = x$ et $v(x) = \mathrm{e}^{-x}$, puis on étudie le signe de la dérivée : l’exponentielle étant strictement positive, il suffit d’étudier le signe de $1 - x$.

  **Étape 1 : dérivée.** $u'(x) = 1$ et $v'(x) = -\mathrm{e}^{-x}$, donc :

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^{-x} + x \times \left(-\mathrm{e}^{-x}\right) \\
  &= \mathrm{e}^{-x} - x\,\mathrm{e}^{-x} \\
  &= (1 - x)\,\mathrm{e}^{-x}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $\mathrm{e}^{-x} > 0$, donc $f'(x)$ a le signe de $1 - x$ : positif avant $1$, négatif après $1$.

  **Étape 3 : valeurs.** $f(0) = 0$ et $f(1) = 1 \times \mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}} \approx 0{,}37$.

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & \dfrac{1}{\mathrm{e}} & & \\
  f & & \nearrow & & \searrow & \\
   & 0 & & & & 0 \\
  \hline
  \end{array}
  $$

  > **2. Démarche.** On utilise le signe de chaque facteur.

  Pour $x \in \interfo{0}{+\infty}$, on a $x \geq 0$ et $\mathrm{e}^{-x} > 0$ : le produit est positif.

  **Conclusion.** $f(x) \geq 0$ pour tout $x \geq 0$.

  > **3. Démarche.** Pour une fonction continue et positive, l’aire sous la courbe est l’intégrale.

  **Étape 1 : hypothèses.** $f$ est continue sur $\interff{0}{\lambda}$ (elle est dérivable), et positive d’après la question 2.

  **Conclusion.** $\mathcal{A}(\lambda) = \displaystyle\int_0^{\lambda} x\,\mathrm{e}^{-x}\,\mathrm{d}x$.

  > **4. Démarche.** On intègre un produit « polynôme × exponentielle » : on dérive le polynôme $x$ et on intègre $\mathrm{e}^{-x}$, dont une primitive est $-\mathrm{e}^{-x}$.

  **Étape 1 : choix des fonctions.**

  | $u(x) = x$ | $u'(x) = 1$ |
  | --- | --- |
  | $v'(x) = \mathrm{e}^{-x}$ | $v(x) = -\mathrm{e}^{-x}$ |

  **Étape 2 : formule.** Le signe « moins » de $v$ change le signe devant la nouvelle intégrale :

  $$
  \begin{aligned}
  \mathcal{A}(\lambda) &= \Big[-x\,\mathrm{e}^{-x}\Big]_0^{\lambda} + \int_0^{\lambda} \mathrm{e}^{-x}\,\mathrm{d}x \\
  &= -\lambda\,\mathrm{e}^{-\lambda} + \Big[-\mathrm{e}^{-x}\Big]_0^{\lambda} \\
  &= -\lambda\,\mathrm{e}^{-\lambda} - \mathrm{e}^{-\lambda} + 1.
  \end{aligned}
  $$

  **Étape 3 : factorisation.** On met $-\mathrm{e}^{-\lambda}$ en facteur dans les deux premiers termes.

  **Conclusion.** $\mathcal{A}(\lambda) = 1 - (\lambda + 1)\,\mathrm{e}^{-\lambda}$.

  > **5. Démarche.** On sépare $(\lambda + 1)\mathrm{e}^{-\lambda}$ en deux termes : l’un tend vers $0$ par croissances comparées, l’autre directement.

  **Étape 1 : limite de chaque terme.** On écrit $(\lambda + 1)\mathrm{e}^{-\lambda} = \dfrac{\lambda}{\mathrm{e}^{\lambda}} + \mathrm{e}^{-\lambda}$.

  - $\dfrac{\lambda}{\mathrm{e}^{\lambda}}$ tend vers $0$, par croissances comparées.
  - $\mathrm{e}^{-\lambda}$ tend vers $0$.

  **Conclusion.** $\lim\limits_{\lambda \to +\infty} \mathcal{A}(\lambda) = 1 - 0 = 1$.

  **Étape 2 : interprétation.** Le domaine sous la courbe sur $\interfo{0}{+\infty}$ est infini en longueur, mais son aire « totale » est finie : elle vaut $1$ u.a. L’aire $\mathcal{A}(\lambda)$ augmente avec $\lambda$ sans jamais dépasser $1$.

  > **6. Démarche.** $\mathcal{A}$ est croissante (sa dérivée est $f \geq 0$, ou : on ajoute de l’aire quand $\lambda$ augmente). On calcule des valeurs successives jusqu’à dépasser $0{,}9$.

  **Étape 1 : sens de variation.** $\mathcal{A}$ est la primitive de $f$ qui s’annule en $0$, donc $\mathcal{A}'(\lambda) = f(\lambda) \geq 0$ : $\mathcal{A}$ est croissante. Une fois $0{,}9$ dépassé, elle reste au-dessus.

  **Étape 2 : valeurs successives.**

  | $n$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- |
  | $\mathcal{A}(n)$ | $1 - 3\mathrm{e}^{-2} \approx 0{,}594$ | $1 - 4\mathrm{e}^{-3} \approx 0{,}801$ | $1 - 5\mathrm{e}^{-4} \approx 0{,}908$ |

  **Conclusion.** Le plus petit entier $n$ tel que $\mathcal{A}(n) \geq 0{,}9$ est $n = 4$.

  > **7. Démarche.** La valeur moyenne est l’intégrale divisée par la longueur de l’intervalle ; ici l’intégrale est $\mathcal{A}(1)$.

  $$
  \begin{aligned}
  \mu &= \frac{1}{1 - 0}\int_0^1 f(x)\,\mathrm{d}x \\
  &= \mathcal{A}(1) \\
  &= 1 - (1 + 1)\,\mathrm{e}^{-1} \\
  &= 1 - \frac{2}{\mathrm{e}} \approx 0{,}26.
  \end{aligned}
  $$

  **Conclusion.** La valeur moyenne de $f$ sur $\interff{0}{1}$ est $1 - \dfrac{2}{\mathrm{e}} \approx 0{,}26$.

  *Vérification :* $f$ croît de $0$ à $\dfrac{1}{\mathrm{e}} \approx 0{,}37$ sur $\interff{0}{1}$, et $0{,}26$ est bien entre les deux.

  **À retenir.** Pour une fonction positive, l’aire sous la courbe entre $0$ et $\lambda$ est une fonction de $\lambda$ qu’on calcule avec une primitive (ici par intégration par parties). Sa limite en $+\infty$ peut être finie : un domaine illimité peut avoir une aire finie.
---
