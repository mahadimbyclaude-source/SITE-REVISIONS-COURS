---
titre: À la fois triangulaires et carrés
type: olympiade
theme: Arithmétique
difficulte: Très difficile
duree_estimee: 60
ordre: 7
enonce: |
  Pour tout entier $n \geq 1$, on note $T_n = 1 + 2 + \cdots + n = \dfrac{n(n + 1)}{2}$ le $n$-ième nombre **triangulaire**. On s’intéresse aux nombres triangulaires qui sont aussi des **carrés** d’entiers.

  1. Calculer $T_1$, $T_2$, …, $T_8$. Lesquels sont des carrés ?
  2. Montrer que $8T_n + 1 = (2n + 1)^2$. Le nombre $2\,027$ est-il triangulaire ?
  3. Montrer que $T_{4n(n + 1)} = 4(2n + 1)^2\,T_n$. En déduire qu’il existe une infinité de nombres à la fois triangulaires et carrés, et en donner un qui est supérieur à $1\,000$.
  4. On cherche une méthode qui en donne davantage. Soit $x$ et $y$ deux entiers. Montrer que

     $$
     (x + 2y)^2 - 2(x + y)^2 = -(x^2 - 2y^2).
     $$

     En partant du couple $(1\,;\,1)$ et en remplaçant $(x\,;\,y)$ par $(x + 2y\,;\,x + y)$, écrire les cinq premiers couples. Que vaut $x^2 - 2y^2$ pour chacun d’eux ?
  5. Montrer que, si $x$ et $y$ sont strictement positifs et si $x^2 - 2y^2$ vaut $1$ ou $-1$, alors $(xy)^2$ est un nombre triangulaire.
  6. En déduire cinq nombres à la fois triangulaires et carrés. Lesquels la question 3 n’avait-elle pas permis de trouver à partir de $T_1$ ?
indices:
  - |
    Piste générale : pour la question 3, applique la formule de $T_N$ avec $N = 4n(n + 1)$, et reconnais $4n^2 + 4n + 1$. Un produit de deux carrés est un carré.
  - |
    Plus précis : pour la question 5, si $x^2 = 2y^2 + 1$, calcule $T_N$ avec $N = 2y^2$. Si $x^2 = 2y^2 - 1$, prends $N = x^2$. Dans les deux cas, $N$ et $N + 1$ sont $x^2$ et $2y^2$.
correction: |
  > **1. Démarche.** On ajoute à chaque fois l’entier suivant.

  On obtient $1$, $3$, $6$, $10$, $15$, $21$, $28$ et $36$.

  **Conclusion.** Les carrés sont $T_1 = 1 = 1^2$ et $T_8 = 36 = 6^2$.

  > **2. Démarche.** On remplace $T_n$ par sa formule et on reconnaît une identité remarquable.

  **Étape 1 : le calcul.**

  $$
  \begin{aligned}
  8T_n + 1 &= 4n(n + 1) + 1 \\
  &= 4n^2 + 4n + 1 \\
  &= (2n + 1)^2
  \end{aligned}
  $$

  **Étape 2 : le nombre $2\,027$.** S’il était triangulaire, $8 \times 2\,027 + 1 = 16\,217$ serait un carré. Or $127^2 = 16\,129$ et $128^2 = 16\,384$ : $16\,217$ est strictement compris entre deux carrés consécutifs.

  **Conclusion.** $2\,027$ n’est pas triangulaire.

  > **3. Démarche.** On applique la formule de $T_N$ avec $N = 4n(n + 1)$, puis on regroupe les facteurs.

  **Étape 1 : le calcul.** On a $N + 1 = 4n^2 + 4n + 1 = (2n + 1)^2$, donc

  $$
  \begin{aligned}
  T_N &= \frac{N(N + 1)}{2} \\
  &= \frac{4n(n + 1)(2n + 1)^2}{2} \\
  &= 4(2n + 1)^2 \times \frac{n(n + 1)}{2} \\
  &= 4(2n + 1)^2\,T_n.
  \end{aligned}
  $$

  **Étape 2 : une infinité de solutions.** Si $T_n = q^2$ est un carré, alors $T_N = \left(2(2n + 1)q\right)^2$ est aussi un carré, et il est plus grand. À partir de $T_1$, on obtient $T_8$, puis un autre, et ainsi de suite, sans jamais s’arrêter.

  **Étape 3 : un exemple.** Avec $n = 8$, on a $N = 4 \times 8 \times 9 = 288$ et

  $$
  \begin{aligned}
  T_{288} &= (2 \times 17 \times 6)^2 \\
  &= 204^2 \\
  &= 41\,616.
  \end{aligned}
  $$

  **Conclusion.** Il existe une infinité de nombres à la fois triangulaires et carrés, par exemple $41\,616$.

  > **4. Démarche.** On développe le membre de gauche, puis on applique la transformation quatre fois.

  **Étape 1 : développer.**

  $$
  \begin{aligned}
  & (x + 2y)^2 - 2(x + y)^2 \\
  =\ & x^2 + 4xy + 4y^2 \\
  & - 2x^2 - 4xy - 2y^2 \\
  =\ & -x^2 + 2y^2 \\
  =\ & -(x^2 - 2y^2)
  \end{aligned}
  $$

  **Étape 2 : les couples.** À partir de $(1\,;\,1)$, on obtient $(3\,;\,2)$, $(7\,;\,5)$, $(17\,;\,12)$ et $(41\,;\,29)$.

  **Étape 3 : les valeurs de $x^2 - 2y^2$.** Pour $(1\,;\,1)$, on trouve $1 - 2 = -1$. À chaque étape, la valeur change de signe : on obtient $-1$, $1$, $-1$, $1$ et $-1$.

  > **5. Démarche.** On étudie les deux cas. Dans chacun, $x^2$ et $2y^2$ sont deux entiers consécutifs.

  **Étape 1 : si $x^2 - 2y^2 = 1$.** On pose $N = 2y^2$. Alors $N + 1 = x^2$ et

  $$
  T_N = \frac{2y^2 \times x^2}{2} = (xy)^2.
  $$

  **Étape 2 : si $x^2 - 2y^2 = -1$.** On pose $N = x^2$. Alors $N + 1 = 2y^2$ et

  $$
  T_N = \frac{x^2 \times 2y^2}{2} = (xy)^2.
  $$

  **Conclusion.** Dans les deux cas, $(xy)^2$ est un nombre triangulaire.

  > **6. Démarche.** On calcule $(xy)^2$ pour les cinq couples, avec le numéro $N$ correspondant.

  - $(1\,;\,1)$ : $N = 1$ et $T_1 = 1^2 = 1$.
  - $(3\,;\,2)$ : $N = 8$ et $T_8 = 6^2 = 36$.
  - $(7\,;\,5)$ : $N = 49$ et $T_{49} = 35^2 = 1\,225$.
  - $(17\,;\,12)$ : $N = 288$ et $T_{288} = 204^2 = 41\,616$.
  - $(41\,;\,29)$ : $N = 1\,681$ et $T_{1681} = 1\,189^2 = 1\,413\,721$.

  La question 3, à partir de $T_1$, donne $T_8$, puis $T_{288}$, puis un numéro bien plus grand que $1\,681$.

  **Conclusion.** La question 3 avait sauté $1\,225$ et $1\,413\,721$.

  **À retenir.** Pour prouver qu’il y a une **infinité** de solutions, on construit une machine qui transforme une solution en une solution plus grande. Il suffit ensuite d’en connaître une seule pour démarrer.
---
