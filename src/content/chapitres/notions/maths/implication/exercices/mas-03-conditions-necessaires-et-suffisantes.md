---
titre: Conditions nécessaires et suffisantes
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - implication
  - quantificateurs
  - systemes-equations
  - Second degré (Première)
ordre: 3

enonce: |
  Dans tout l’exercice, $b$ et $c$ sont deux réels, $f$ est la fonction définie sur $\R$ par $f(x) = x^2 + bx + c$, et $\Delta = b^2 - 4c$.

  **Partie A. Un trinôme toujours positif**

  1. Montrer que pour tout réel $x$, $f(x) = \left(x + \dfrac{b}{2}\right)^2 - \dfrac{\Delta}{4}$.
  2. Montrer que $\big(\forall x \in \R,\ f(x) > 0\big) \iff \Delta < 0$. Pour le sens « $\Rightarrow$ », on raisonnera par contraposée.
  3. Pour quelles valeurs du réel $m$ a-t-on $\forall x \in \R,\ x^2 + mx + m + 3 > 0$ ?

  **Partie B. Deux solutions positives**

  On suppose dans cette partie que l’équation $f(x) = 0$ a deux solutions distinctes $x_1$ et $x_2$.

  4. Montrer que $x_1 + x_2 = -b$ et $x_1 x_2 = c$.
  5. Montrer que : $x_1$ et $x_2$ sont strictement positives $\iff$ ($b < 0$ et $c > 0$).
  6. En déduire une condition nécessaire et suffisante portant sur $\Delta$, $b$ et $c$, sans supposer l’existence des solutions, pour que l’équation $x^2 + bx + c = 0$ ait deux solutions distinctes strictement positives.
  7. La condition « $c > 0$ » est-elle nécessaire ? suffisante ?
  8. Pour quelles valeurs du réel $m$ l’équation $x^2 - 2mx + m + 2 = 0$ a-t-elle deux solutions distinctes strictement positives ? Vérifier avec $m = 3$.

indices:
  - |
    Question 2 : pour « $\Leftarrow$ », utilise la forme canonique ; pour « $\Rightarrow$ », la contraposée est « $\Delta \geq 0 \Rightarrow \exists x \in \R,\ f(x) \leq 0$ » : essaie $x = -\dfrac{b}{2}$. Question 4 : développe $(x - x_1)(x - x_2)$ et identifie, ou utilise les formules des racines.
  - |
    Question 5 : si le produit est positif, les deux solutions sont de même signe ; la somme dit lequel. Question 8 : calcule $\Delta$ en fonction de $m$, factorise, puis écris les trois conditions et prends leur intersection.

correction: |
  > **1. Démarche.** On développe le membre de droite.

  Pour tout réel $x$, avec $\Delta = b^2 - 4c$ :

  $$
  \begin{aligned}
  \left(x + \frac{b}{2}\right)^2 - \frac{\Delta}{4} &= x^2 + bx + \frac{b^2}{4} - \frac{b^2 - 4c}{4} \\
  &= x^2 + bx + \frac{b^2 - b^2 + 4c}{4} \\
  &= x^2 + bx + c \\
  &= f(x).
  \end{aligned}
  $$

  > **2. Démarche.** On démontre la réciproque directement, et le sens direct par contraposée.

  « $\Leftarrow$ » : si $\Delta < 0$, alors pour tout réel $x$, $f(x) = \left(x + \dfrac{b}{2}\right)^2 - \dfrac{\Delta}{4} \geq -\dfrac{\Delta}{4} > 0$.

  « $\Rightarrow$ » : la contraposée est « $\Delta \geq 0 \Rightarrow \exists x \in \R,\ f(x) \leq 0$ ». Si $\Delta \geq 0$, alors $f\left(-\dfrac{b}{2}\right) = -\dfrac{\Delta}{4} \leq 0$ : le réel $-\dfrac{b}{2}$ convient.

  > **3. Démarche.** On applique la question 2 avec $b = m$ et $c = m + 3$.

  **Étape 1 : discriminant.** Ici $b = m$ et $c = m + 3$ :

  $$
  \begin{aligned}
  \Delta &= m^2 - 4(m + 3) \\
  &= m^2 - 4m - 12 \\
  &= (m - 6)(m + 2).
  \end{aligned}
  $$

  **Étape 2 : condition.** D’après la question 2, elle équivaut à $\Delta < 0$, c’est-à-dire $(m - 6)(m + 2) < 0$. Ce trinôme en $m$ a pour racines $-2$ et $6$, et il est négatif entre ses racines.

  **Conclusion.** La condition cherchée est $-2 < m < 6$.

  > **4. Démarche.** Un trinôme qui a deux racines se factorise ; on identifie les coefficients.

  Pour tout réel $x$, $x^2 + bx + c = (x - x_1)(x - x_2) = x^2 - (x_1 + x_2)x + x_1 x_2$. Par identification des coefficients (deux fonctions polynômes égales en tout réel ont les mêmes coefficients), $-(x_1 + x_2) = b$ et $x_1 x_2 = c$.

  > **5. Démarche.** On démontre les deux sens à l’aide de la somme et du produit.

  « $\Rightarrow$ » : si $x_1 > 0$ et $x_2 > 0$, alors $-b = x_1 + x_2 > 0$ et $c = x_1 x_2 > 0$.

  « $\Leftarrow$ » : si $c = x_1 x_2 > 0$, les deux solutions sont non nulles et de même signe. Si elles étaient toutes deux négatives, leur somme $-b$ serait négative, ce qui contredit $b < 0$. Elles sont donc toutes les deux strictement positives.

  > **6. Démarche.** On ajoute la condition d’existence de deux solutions distinctes.

  L’équation a deux solutions distinctes si et seulement si $\Delta > 0$. Avec la question 5 : l’équation a deux solutions distinctes strictement positives $\iff$ ($\Delta > 0$, $b < 0$ et $c > 0$).

  > **7. Démarche.** On teste les deux sens avec des exemples.

  Nécessaire : oui, d’après la question 6. Suffisante : non. Par exemple, $x^2 + x + 1$ a $c = 1 > 0$ mais aucune solution ($\Delta = -3$), et $x^2 + 3x + 2$ a $c = 2 > 0$ mais ses solutions $-1$ et $-2$ sont négatives.

  > **8. Démarche.** On écrit les trois conditions de la question 6 en fonction de $m$, puis on prend leur intersection.

  **Étape 1 : discriminant.** Ici $b = -2m$ et $c = m + 2$ :

  $$
  \begin{aligned}
  \Delta &= (-2m)^2 - 4(m + 2) \\
  &= 4(m^2 - m - 2) \\
  &= 4(m - 2)(m + 1).
  \end{aligned}
  $$

  **Étape 2 : les trois conditions.**

  - $\Delta > 0$ si et seulement si $m < -1$ ou $m > 2$ ;
  - $b < 0 \iff -2m < 0 \iff m > 0$ ;
  - $c > 0 \iff m > -2$.

  **Étape 3 : intersection.** La deuxième condition impose $m > 0$, ce qui élimine $m < -1$. Il reste $m > 2$, et la troisième condition est alors vérifiée.

  **Conclusion.** Les deux solutions sont distinctes et strictement positives si et seulement si $m > 2$.

  *Vérification pour $m = 3$ :* $x^2 - 6x + 5 = (x - 1)(x - 5)$ a pour solutions $1$ et $5$, qui sont bien distinctes et positives.

  **À retenir.** Une condition nécessaire et suffisante se démontre en deux sens. Pour montrer qu’une condition n’est pas suffisante, un contre-exemple suffit.
---
