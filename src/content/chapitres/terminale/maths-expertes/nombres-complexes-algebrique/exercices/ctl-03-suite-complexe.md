---
titre: Une suite de nombres complexes
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - nombres-complexes-algebrique
  - Suites et récurrence (spé maths)
  - Fonction logarithme (spé maths)
ordre: 3

enonce: |
  On définit la suite de nombres complexes $(z_n)$ par $z_0 = 4$ et, pour tout entier naturel $n$,

  $$
  z_{n+1} = \frac{1 + \mathrm{i}}{2}\,z_n.
  $$

  1. Calculer $z_1$, $z_2$ et $z_3$ sous forme algébrique.
  2. On pose $r_n = |z_n|$. Montrer que $(r_n)$ est une suite géométrique dont on précisera la raison, puis exprimer $r_n$ en fonction de $n$.
  3. Déterminer la limite de $(r_n)$.
  4. Déterminer le plus petit entier $n$ tel que $r_n < 0,01$.
  5. Calculer $\left(\dfrac{1 + \mathrm{i}}{2}\right)^8$. En déduire, pour tout $n$, une relation entre $z_{n+8}$ et $z_n$, puis la valeur de $z_8$.
  6. Pour quels entiers $n$ le nombre $z_n$ est-il un réel ?

indices:
  - |
    Pour la question 2, utilise $|z z'| = |z|\,|z'|$ et calcule $\left|\dfrac{1 + \mathrm{i}}{2}\right|$.
  - |
    Pour la question 4, résous $4\left(\dfrac{\sqrt{2}}{2}\right)^n < 0,01$ avec le logarithme, sans oublier que $\ln\left(\dfrac{\sqrt{2}}{2}\right) < 0$.
  - |
    Pour la question 5, $(1 + \mathrm{i})^2 = 2\mathrm{i}$. Pour la question 6, observe $z_0$ à $z_7$ : un seul d’entre eux est réel en plus de $z_0$, et la relation de la question 5 permet de conclure.

correction: |
  > **1. Démarche.** On applique la relation de récurrence, en développant à chaque étape.

  $$
  \begin{aligned}
  z_1 &= \frac{1 + \mathrm{i}}{2} \times 4 = 2(1 + \mathrm{i}) = 2 + 2\mathrm{i} \\
  z_2 &= \frac{1 + \mathrm{i}}{2} \times 2(1 + \mathrm{i}) = (1 + \mathrm{i})^2 = 2\mathrm{i} \\
  z_3 &= \frac{1 + \mathrm{i}}{2} \times 2\mathrm{i} = \mathrm{i}(1 + \mathrm{i}) = -1 + \mathrm{i}
  \end{aligned}
  $$

  > **2. Démarche.** Le module d’un produit est le produit des modules : on « passe au module » dans la relation de récurrence.

  **Étape 1 : module du coefficient.**

  $$
  \left|\frac{1 + \mathrm{i}}{2}\right| = \frac{|1 + \mathrm{i}|}{2} = \frac{\sqrt{2}}{2}.
  $$

  **Étape 2 : relation de récurrence.** Pour tout $n$ :

  $$
  \begin{aligned}
  r_{n+1} &= |z_{n+1}| \\
  &= \left|\frac{1 + \mathrm{i}}{2}\right| \times |z_n| \\
  &= \frac{\sqrt{2}}{2}\,r_n.
  \end{aligned}
  $$

  **Conclusion.** $(r_n)$ est géométrique de raison $\dfrac{\sqrt{2}}{2}$ et de premier terme $r_0 = |4| = 4$. Pour tout $n$, $r_n = 4\left(\dfrac{\sqrt{2}}{2}\right)^n$.

  > **3. Démarche.** Limite d’une suite géométrique : $q^n \to 0$ lorsque $0 \leq q < 1$.

  **Étape 1 : limite de la puissance.** $0 < \dfrac{\sqrt{2}}{2} < 1$, donc $\lim\limits_{n \to +\infty} \left(\dfrac{\sqrt{2}}{2}\right)^n = 0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} r_n = 0$ : les nombres $z_n$ se rapprochent de $0$.

  > **4. Démarche.** On isole la puissance, on applique $\ln$ (strictement croissante), puis on divise par un logarithme négatif, ce qui change le sens.

  **Étape 1 : inéquation.** $\ln$ est strictement croissante :

  $$
  \begin{aligned}
  & 4\left(\frac{\sqrt{2}}{2}\right)^n < 0{,}01 \\
  \iff\ & \left(\frac{\sqrt{2}}{2}\right)^n < 0{,}0025 \\
  \iff\ & n\ln\left(\frac{\sqrt{2}}{2}\right) < \ln(0{,}0025) \\
  \iff\ & n > \frac{\ln(0{,}0025)}{\ln\left(\frac{\sqrt{2}}{2}\right)}.
  \end{aligned}
  $$

  À la dernière ligne, le sens change car $\ln\left(\dfrac{\sqrt{2}}{2}\right) < 0$.

  **Étape 2 : valeur approchée.** Ce quotient est environ égal à $17{,}3$.

  **Conclusion.** Le plus petit entier est $n = 18$.

  *Vérification :* $r_{17} \approx 0{,}0110$ et $r_{18} \approx 0{,}0078$.

  > **5. Démarche.** On calcule $\left(\dfrac{1 + \mathrm{i}}{2}\right)^2$ d’abord, puis on l’élève à la puissance $4$. Ensuite on applique huit fois la relation de récurrence.

  **Étape 1 : carré.**

  $$
  \begin{aligned}
  \left(\frac{1 + \mathrm{i}}{2}\right)^2 &= \frac{(1 + \mathrm{i})^2}{4} \\
  &= \frac{2\mathrm{i}}{4} \\
  &= \frac{\mathrm{i}}{2}.
  \end{aligned}
  $$

  **Étape 2 : puissance $8$.**

  $$
  \begin{aligned}
  \left(\frac{1 + \mathrm{i}}{2}\right)^8 &= \left(\frac{\mathrm{i}}{2}\right)^4 \\
  &= \frac{\mathrm{i}^4}{2^4} \\
  &= \frac{1}{16}.
  \end{aligned}
  $$

  **Étape 3 : relation entre $z_{n+8}$ et $z_n$.** Passer de $z_n$ à $z_{n+8}$, c’est multiplier huit fois par $\dfrac{1 + \mathrm{i}}{2}$ :

  $$
  z_{n+8} = \left(\frac{1 + \mathrm{i}}{2}\right)^8 z_n = \frac{1}{16}\,z_n.
  $$

  **Conclusion.** Avec $n = 0$ : $z_8 = \dfrac{z_0}{16} = \dfrac{4}{16} = \dfrac{1}{4}$.

  > **6. Démarche.** On calcule les huit premiers termes, puis on utilise $z_{n+8} = \dfrac{z_n}{16}$ : multiplier par le réel $\dfrac{1}{16}$ ne change pas le fait d’être réel ou non.

  **Étape 1 : huit premiers termes.** D’après la question 5, $z_{n+2} = \dfrac{\mathrm{i}}{2}\,z_n$ :

  | $n$ | $z_n$ | Réel ? |
  | --- | --- | --- |
  | $0$ | $4$ | oui |
  | $1$ | $2 + 2\mathrm{i}$ | non |
  | $2$ | $2\mathrm{i}$ | non |
  | $3$ | $-1 + \mathrm{i}$ | non |
  | $4$ | $-1$ | oui |
  | $5$ | $-\dfrac{1}{2} - \dfrac{1}{2}\mathrm{i}$ | non |
  | $6$ | $-\dfrac{1}{2}\mathrm{i}$ | non |
  | $7$ | $\dfrac{1}{4} - \dfrac{1}{4}\mathrm{i}$ | non |

  **Étape 2 : termes suivants.** $z_{n+8} = \dfrac{1}{16}\,z_n$. Multiplier par le réel non nul $\dfrac{1}{16}$ ne change pas le fait d’être réel ou non : le tableau se répète tous les $8$ rangs.

  **Conclusion.** $z_n$ est réel si et seulement si le reste de $n$ dans la division par $8$ est $0$ ou $4$, c’est-à-dire si et seulement si $n$ est un multiple de $4$.

  **À retenir.** Pour une suite $z_{n+1} = q\,z_n$ avec $q$ complexe, la suite des modules est géométrique réelle de raison $|q|$ : on retrouve les outils des suites et du logarithme. On verra avec la forme exponentielle que multiplier par $\dfrac{1 + \mathrm{i}}{2}$ fait « tourner » d’un huitième de tour, ce qui explique la périodicité de $8$.
---
