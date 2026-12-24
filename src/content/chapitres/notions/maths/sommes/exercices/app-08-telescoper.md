---
titre: Calculer une somme télescopique
type: application
notion: Sommes télescopiques
difficulte: Moyen
ordre: 8

enonce: |
  1. Sommes de fractions.
     - **a.** Vérifier que pour tout entier $k \geq 1$, $\dfrac{1}{k} - \dfrac{1}{k + 1} = \dfrac{1}{k(k + 1)}$.
     - **b.** En déduire que pour tout $n \geq 1$, $\displaystyle\sum_{k=1}^{n} \frac{1}{k(k + 1)} = \frac{n}{n + 1}$, puis donner la valeur de $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \cdots + \dfrac{1}{99 \times 100}$.
  2. Calculer $\displaystyle\sum_{k=1}^{99} \left(\sqrt{k + 1} - \sqrt{k}\right)$.
  3. Somme des nombres impairs.
     - **a.** Calculer $\displaystyle\sum_{k=0}^{n} \big((k + 1)^2 - k^2\big)$.
     - **b.** En déduire la valeur de $\displaystyle\sum_{k=0}^{n} (2k + 1)$.

indices:
  - |
    Une somme de la forme $\displaystyle\sum_{k=p}^{n} \big(f(k + 1) - f(k)\big)$ vaut $f(n + 1) - f(p)$ : tous les termes intermédiaires s’annulent.
  - |
    Pour la question 1, $f(k) = -\dfrac{1}{k}$ ou bien écris les premiers termes en colonne. Pour la question 3, développe $(k + 1)^2 - k^2$.

correction: |
  > **1.a. Démarche.** On met les deux fractions au même dénominateur.

  Le dénominateur commun est $k(k + 1)$ :

  $$
  \begin{aligned}
  \frac{1}{k} - \frac{1}{k + 1} &= \frac{(k + 1) - k}{k(k + 1)} \\
  &= \frac{1}{k(k + 1)}.
  \end{aligned}
  $$

  > **1.b. Démarche.** On remplace le terme général par la différence trouvée et on écrit les termes : ils s’annulent deux à deux.

  **Étape 1 : remplacement.** D’après la question 1.a :

  $$
  \sum_{k=1}^{n} \frac{1}{k(k + 1)} = \sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k + 1}\right).
  $$

  **Étape 2 : simplification.** On écrit les termes :

  $$
  \left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n + 1}\right).
  $$

  Chaque fraction soustraite est ajoutée dans la parenthèse suivante. Il ne reste que la première et la dernière :

  $$
  \begin{aligned}
  \sum_{k=1}^{n} \frac{1}{k(k + 1)} &= 1 - \frac{1}{n + 1} \\
  &= \frac{n + 1 - 1}{n + 1} \\
  &= \frac{n}{n + 1}.
  \end{aligned}
  $$

  **Étape 3 : application.** Le dernier terme $\dfrac{1}{99 \times 100}$ correspond à $k = 99$, donc $n = 99$.

  **Conclusion.** La somme est égale à $\dfrac{99}{100}$.

  > **2. Démarche.** Le terme général est déjà de la forme $f(k + 1) - f(k)$, avec $f(k) = \sqrt{k}$.

  **Étape 1 : reconnaître le télescopage.** Le terme général est $f(k + 1) - f(k)$, avec $f(k) = \sqrt{k}$. La somme est donc égale à $f(100) - f(1)$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \sum_{k=1}^{99} \left(\sqrt{k + 1} - \sqrt{k}\right) &= \sqrt{100} - \sqrt{1} \\
  &= 10 - 1 \\
  &= 9.
  \end{aligned}
  $$

  > **3.a. Démarche.** Télescopage avec $f(k) = k^2$, de $k = 0$ à $k = n$.

  Le terme général est $f(k + 1) - f(k)$, avec $f(k) = k^2$. Il reste $f(n + 1) - f(0)$ :

  $$
  \begin{aligned}
  \sum_{k=0}^{n} \big((k + 1)^2 - k^2\big) &= (n + 1)^2 - 0^2 \\
  &= (n + 1)^2.
  \end{aligned}
  $$

  > **3.b. Démarche.** On reconnaît le terme général après développement.

  **Étape 1 : développement.**

  $$
  \begin{aligned}
  (k + 1)^2 - k^2 &= k^2 + 2k + 1 - k^2 \\
  &= 2k + 1.
  \end{aligned}
  $$

  **Étape 2 : égalité des sommes.** Les deux sommes ont le même terme général et les mêmes bornes :

  $$
  \sum_{k=0}^{n} (2k + 1) = (n + 1)^2.
  $$

  **Conclusion.** La somme des $n + 1$ premiers nombres impairs est $(n + 1)^2$.

  *Vérification :* pour $n = 2$, $1 + 3 + 5 = 9 = 3^2$.

  **À retenir.** Dans une somme télescopique, il ne reste que « le dernier moins le premier ». On vérifie le résultat sur une petite valeur, par exemple $n = 1$.
---
