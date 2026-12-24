---
titre: Une équation qui dépend d’un paramètre
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - second-degre
  - Signe d’un quotient (Seconde)
ordre: 1
enonce: |
  Pour tout réel $m$, on considère l’équation d’inconnue $x$ :

  $$
  (E_m) : \quad (m - 1)x^2 - 2mx + m + 2 = 0.
  $$

  1. Résoudre l’équation $(E_1)$, c’est-à-dire le cas $m = 1$.
  2. On suppose désormais $m \neq 1$.
     1. Justifier que $(E_m)$ est une équation du second degré et montrer que son discriminant vaut $\Delta = 4(2 - m)$.
     2. Discuter, selon les valeurs de $m$, le nombre de solutions de $(E_m)$.
  3. Déterminer la valeur de $m$ pour laquelle $-1$ est solution de $(E_m)$, puis trouver l’autre solution sans calculer de discriminant.
  4. Déterminer les valeurs de $m$ pour lesquelles $(E_m)$ admet deux solutions de signes contraires.
indices:
  - |
    Pour $m = 1$, le coefficient de $x^2$ s’annule : l’équation n’est plus du second degré. Ensuite, identifie $a = m - 1$, $b = -2m$ et $c = m + 2$, et utilise les propriétés du cours (discriminant, somme et produit des racines).
  - |
    Question 3 : remplace $x$ par $-1$, puis utilise le produit des racines $\dfrac{c}{a}$. Question 4 : deux racines sont de signes contraires exactement quand leur produit $\dfrac{c}{a} = \dfrac{m + 2}{m - 1}$ est strictement négatif (et dans ce cas $ac < 0$ garantit $\Delta > 0$). Fais un tableau de signes de ce quotient.
correction: |
  > **1. Démarche.** On remplace $m$ par $1$. Le coefficient de $x^2$ devient nul : ce n’est plus une équation du second degré, et on ne calcule surtout pas de discriminant.

  Pour $m = 1$, l’équation $(E_1)$ s’écrit

  $$
  \begin{aligned}
  & (1 - 1)x^2 - 2 \times 1 \times x + 1 + 2 = 0 \\
  \iff\ & -2x + 3 = 0 \\
  \iff\ & 2x = 3 \\
  \iff\ & x = \frac{3}{2}.
  \end{aligned}
  $$

  **Conclusion.** Pour $m = 1$, l’équation a une seule solution : $S = \left\{\dfrac{3}{2}\right\}$.

  > **2.a. Démarche.** Une équation $ax^2 + bx + c = 0$ est du second degré si et seulement si $a \neq 0$. On identifie $a$, $b$ et $c$, qui dépendent de $m$, puis on applique $\Delta = b^2 - 4ac$.

  **Étape 1 : second degré.** On a $a = m - 1$, $b = -2m$ et $c = m + 2$. Si $m \neq 1$, alors $a \neq 0$ : $(E_m)$ est bien une équation du second degré.

  **Étape 2 : discriminant.** On développe d’abord le produit $(m - 1)(m + 2) = m^2 + 2m - m - 2 = m^2 + m - 2$. Alors

  $$
  \begin{aligned}
  \Delta &= (-2m)^2 - 4(m - 1)(m + 2) \\
  &= 4m^2 - 4(m^2 + m - 2) \\
  &= 4m^2 - 4m^2 - 4m + 8 \\
  &= 8 - 4m \\
  &= 4(2 - m).
  \end{aligned}
  $$

  > **2.b. Démarche.** Le nombre de solutions dépend du signe de $\Delta$. Comme $4 > 0$, $\Delta$ a le même signe que $2 - m$.

  - Si $m < 2$ (et $m \neq 1$), alors $2 - m > 0$, donc $\Delta > 0$ : il y a **deux** solutions distinctes.
  - Si $m = 2$, alors $\Delta = 0$ : il y a **une seule** solution, $x_0 = -\dfrac{b}{2a} = \dfrac{2m}{2(m - 1)} = \dfrac{4}{2} = 2$.
  - Si $m > 2$, alors $2 - m < 0$, donc $\Delta < 0$ : il n’y a **aucune** solution réelle.

  *Vérification pour $m = 2$ :* l’équation est $x^2 - 4x + 4 = 0$, soit $(x - 2)^2 = 0$, qui a bien $2$ pour seule solution.

  **Conclusion**, en tenant compte de la question 1 : $(E_m)$ a deux solutions si $m < 2$ et $m \neq 1$, une seule si $m = 1$ ou $m = 2$, et aucune si $m > 2$.

  > **3. Démarche.** Dire que $-1$ est solution, c’est dire que l’égalité est vraie quand on remplace $x$ par $-1$. On obtient une équation d’inconnue $m$. L’autre solution se trouve ensuite avec le produit des racines $\dfrac{c}{a}$.

  **Étape 1 : valeur de $m$.** On remplace $x$ par $-1$ :

  $$
  \begin{aligned}
  & (m - 1) \times (-1)^2 - 2m \times (-1) + m + 2 = 0 \\
  \iff\ & m - 1 + 2m + m + 2 = 0 \\
  \iff\ & 4m + 1 = 0 \\
  \iff\ & m = -\frac{1}{4}.
  \end{aligned}
  $$

  **Étape 2 : produit des racines.** Pour $m = -\dfrac{1}{4}$, on calcule $a = m - 1 = -\dfrac{5}{4}$ et $c = m + 2 = \dfrac{7}{4}$. Donc

  $$
  \begin{aligned}
  x_1 x_2 &= \frac{c}{a} \\
  &= \frac{\frac{7}{4}}{-\frac{5}{4}} \\
  &= \frac{7}{4} \times \left(-\frac{4}{5}\right) \\
  &= -\frac{7}{5}.
  \end{aligned}
  $$

  Avec $x_1 = -1$, on obtient $-x_2 = -\dfrac{7}{5}$, donc $x_2 = \dfrac{7}{5}$.

  **Conclusion.** $-1$ est solution pour $m = -\dfrac{1}{4}$, et l’autre solution est alors $\dfrac{7}{5}$.

  *Vérification avec la somme :* $-\dfrac{b}{a} = \dfrac{2m}{m - 1} = \dfrac{-\frac{1}{2}}{-\frac{5}{4}} = \dfrac{2}{5}$, et on a bien $-1 + \dfrac{7}{5} = \dfrac{2}{5}$.

  > **4. Démarche.** Deux nombres sont de signes contraires si et seulement si leur produit est strictement négatif. Or le produit des solutions est $\dfrac{c}{a}$ : on étudie donc le signe de $\dfrac{m + 2}{m - 1}$.

  **Étape 1 : la condition $\dfrac{c}{a} < 0$ suffit.** Si $\dfrac{c}{a} < 0$, alors $a$ et $c$ sont de signes contraires, donc $-4ac > 0$ et $\Delta = b^2 - 4ac > 0$. L’équation a donc automatiquement deux solutions. Réciproquement, si les deux solutions sont de signes contraires, leur produit $\dfrac{c}{a}$ est strictement négatif.

  **Étape 2 : signe du quotient.** Le numérateur s’annule pour $m = -2$ et le dénominateur pour $m = 1$ (valeur interdite) :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  m & -\infty & & -2 & & 1 & & +\infty \\
  \hline
  m + 2 & & - & 0 & + & | & + & \\
  m - 1 & & - & | & - & 0 & + & \\
  \hline
  \dfrac{m + 2}{m - 1} & & + & 0 & - & \| & + & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $(E_m)$ admet deux solutions de signes contraires si et seulement si $m \in \interoo{-2}{1}$.

  **À retenir.** Avec un paramètre, la première question à se poser est : « le coefficient de $x^2$ peut-il être nul ? » Ensuite, le signe de $\Delta$ donne le nombre de solutions, et le signe de $\dfrac{c}{a}$ dit si elles sont de signes contraires.
---
