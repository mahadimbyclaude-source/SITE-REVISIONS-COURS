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

  $\dfrac{1}{k} - \dfrac{1}{k + 1} = \dfrac{(k + 1) - k}{k(k + 1)} = \dfrac{1}{k(k + 1)}$.

  > **1.b. Démarche.** On remplace le terme général par la différence trouvée et on écrit les termes : ils s’annulent deux à deux.

  $$
  \sum_{k=1}^{n} \frac{1}{k(k + 1)} = \left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n + 1}\right) = 1 - \frac{1}{n + 1} = \frac{n}{n + 1}.
  $$

  La somme proposée correspond à $n = 99$ : elle vaut $\dfrac{99}{100}$.

  > **2. Démarche.** Le terme général est déjà de la forme $f(k + 1) - f(k)$, avec $f(k) = \sqrt{k}$.

  Il reste le dernier terme moins le premier : $\sqrt{100} - \sqrt{1} = 10 - 1 = 9$.

  > **3.a. Démarche.** Télescopage avec $f(k) = k^2$, de $k = 0$ à $k = n$.

  $\displaystyle\sum_{k=0}^{n} \big((k + 1)^2 - k^2\big) = (n + 1)^2 - 0^2 = (n + 1)^2$.

  > **3.b. Démarche.** On reconnaît le terme général après développement.

  $(k + 1)^2 - k^2 = 2k + 1$, donc $\displaystyle\sum_{k=0}^{n} (2k + 1) = (n + 1)^2$ : la somme des $n + 1$ premiers nombres impairs est un carré.

  **À retenir.** Dans une somme télescopique, il ne reste que « le dernier moins le premier ». On vérifie le résultat sur une petite valeur, par exemple $n = 1$.
---
