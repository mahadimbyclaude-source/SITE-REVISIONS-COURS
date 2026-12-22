---
titre: Commuter avec tout le monde, s’annuler en deux coups
type: llg
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - calcul-matriciel
ordre: 1
enonce: |
  Toutes les matrices de l’exercice sont carrées d’ordre $2$, à coefficients réels. On note $I_2$ la matrice identité et $O_2$ la matrice nulle.

  1. Déterminer toutes les matrices $M$ qui commutent avec **toutes** les matrices $A$, c’est-à-dire telles que $AM = MA$ pour toute matrice $A$.
  2. Soit $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. On pose $t = a + d$ et $\delta = ad - bc$. Montrer que $M^2 = tM - \delta I_2$.
  3. Soit $M$ une matrice telle qu’il existe un entier $k \geq 1$ pour lequel $M^k = O_2$. Montrer que $M^2 = O_2$.
  4. Déterminer toutes les matrices $M$ telles que $M^2 = I_2$. Combien y en a-t-il ?
  5. Trouver une matrice $M$ à coefficients entiers, différente de $I_2$, telle que $M^3 = I_2$.
indices:
  - |
    Piste générale : pour 1, il est inutile de tester toutes les matrices : deux matrices $A$ très simples suffisent. À partir de la question 3, n’utilise plus les coefficients : tout se fait avec l’égalité de la question 2.
  - |
    Plus précis : pour 1, essaie $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $A = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$. Pour 3, montre que $M$ n’est pas inversible, donc $\delta = 0$ et $M^2 = tM$. Pour 5, cherche $t$ et $\delta$ tels que $M^2 + M + I_2 = O_2$.
correction: |
  > **1. Démarche.** On teste la condition avec deux matrices $A$ contenant un seul $1$ : elles donnent toutes les contraintes. On vérifie ensuite que les matrices trouvées conviennent.

  **Analyse.** Soit $M = \begin{pmatrix} x & y \\ z & w \end{pmatrix}$ une matrice qui commute avec toutes les autres. Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ :

  $$
  AM = \begin{pmatrix} z & w \\ 0 & 0 \end{pmatrix} \quad \text{et} \quad MA = \begin{pmatrix} 0 & x \\ 0 & z \end{pmatrix}, \qquad \text{donc} \qquad \begin{cases} z = 0 \\ w = x \end{cases}
  $$

  Avec $A = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, $AM = \begin{pmatrix} 0 & 0 \\ x & y \end{pmatrix}$ et $MA = \begin{pmatrix} y & 0 \\ w & 0 \end{pmatrix}$, donc $y = 0$. Ainsi $M = xI_2$.

  **Synthèse.** Pour tout réel $\lambda$ et toute matrice $A$, $A(\lambda I_2) = \lambda A = (\lambda I_2)A$.

  Les matrices cherchées sont les matrices $\lambda I_2$, avec $\lambda \in \R$.

  > **2. Démarche.** On calcule les deux membres et on compare.

  $$
  M^2 = \begin{pmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2 \end{pmatrix} = \begin{pmatrix} a^2 + bc & tb \\ tc & bc + d^2 \end{pmatrix}.
  $$

  D’autre part,

  $$
  tM - \delta I_2 = \begin{pmatrix} (a + d)a - (ad - bc) & tb \\ tc & (a + d)d - (ad - bc) \end{pmatrix} = \begin{pmatrix} a^2 + bc & tb \\ tc & d^2 + bc \end{pmatrix}.
  $$

  Les deux matrices sont égales : $M^2 = tM - \delta I_2$.

  > **3. Démarche.** On montre d’abord que $\delta = 0$, ce qui simplifie l’égalité de la question 2. Les puissances de $M$ se calculent alors toutes.

  Si $M$ était inversible, on multiplierait $M^k = O_2$ par $\bigl(M^{-1}\bigr)^k$ et on obtiendrait $I_2 = O_2$, ce qui est faux. Donc $M$ n’est pas inversible, et $\delta = ad - bc = 0$. La question 2 donne $M^2 = tM$.

  On en déduit, par récurrence, que $M^j = t^{j-1}M$ pour tout entier $j \geq 1$ : c’est vrai pour $j = 1$, et si $M^j = t^{j-1}M$, alors $M^{j+1} = t^{j-1}M^2 = t^jM$.

  Avec $j = k$ : $t^{k-1}M = O_2$.

  - Si $M = O_2$, alors $M^2 = O_2$.
  - Sinon, $t^{k-1} = 0$, donc $t = 0$ et $M^2 = tM = O_2$.

  Dans tous les cas, $M^2 = O_2$. Une matrice d’ordre $2$ dont une puissance est nulle a donc déjà son carré nul.

  > **4. Démarche.** On remplace $M^2$ par $I_2$ dans la question 2 et on discute selon que $t$ est nul ou non.

  Si $M^2 = I_2$, alors $I_2 = tM - \delta I_2$, donc $tM = (1 + \delta)I_2$.

  - **Si $t \neq 0$**, $M = \dfrac{1 + \delta}{t}I_2$ est de la forme $\lambda I_2$, et $M^2 = \lambda^2I_2 = I_2$ donne $\lambda = 1$ ou $\lambda = -1$. Donc $M = I_2$ ou $M = -I_2$, qui conviennent.
  - **Si $t = 0$**, alors $(1 + \delta)I_2 = O_2$, donc $\delta = -1$. Réciproquement, si $t = 0$ et $\delta = -1$, la question 2 donne $M^2 = 0 \times M + I_2 = I_2$.

  Avec $t = 0$, $d = -a$ et $\delta = -a^2 - bc = -1$. Les solutions sont donc $I_2$, $-I_2$ et toutes les matrices

  $$
  \begin{pmatrix} a & b \\ c & -a \end{pmatrix} \qquad \text{telles que} \qquad a^2 + bc = 1.
  $$

  Il y en a une **infinité** : par exemple, $\begin{pmatrix} 1 & b \\ 0 & -1 \end{pmatrix}$ convient pour tout réel $b$. L’équation $x^2 = 1$, qui n’a que deux solutions dans $\R$, en a une infinité pour les matrices.

  > **5. Démarche.** On s’inspire de la factorisation $x^3 - 1 = (x - 1)(x^2 + x + 1)$ : il suffit que $M^2 + M + I_2 = O_2$, ce que la question 2 traduit par des conditions sur $t$ et $\delta$.

  Si $M^2 + M + I_2 = O_2$, alors, en multipliant par $M - I_2$, $M^3 - I_2 = O_2$. D’après la question 2, $M^2 = tM - \delta I_2$ : il suffit de prendre $t = -1$ et $\delta = 1$.

  On cherche des entiers tels que $a + d = -1$ et $ad - bc = 1$. Avec $a = 0$ et $d = -1$, il faut $bc = -1$, par exemple $b = -1$ et $c = 1$ :

  $$
  M = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}.
  $$

  Vérification : $M^2 = \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix}$ et $M^3 = M^2 \times M = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$.

  **À retenir.** L’égalité $M^2 = tM - \delta I_2$ remplace presque tous les calculs sur les matrices d’ordre $2$ : elle ramène toute puissance de $M$ à une combinaison de $M$ et de $I_2$. Pour une condition « pour toute matrice $A$ », on teste des matrices $A$ très simples, puis on vérifie.
---
