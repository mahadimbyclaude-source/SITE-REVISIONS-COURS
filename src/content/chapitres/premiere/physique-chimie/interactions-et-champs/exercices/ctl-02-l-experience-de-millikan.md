---
titre: L’expérience de Millikan
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - interactions-et-champs
ordre: 2

enonce: |
  En 1909, Robert Millikan pulvérise de fines gouttelettes d’huile entre deux plaques métalliques horizontales, distantes de $d = 1,0$ cm. En frottant contre la buse du pulvérisateur, les gouttelettes se chargent négativement. En réglant la tension $U$ entre les plaques, il peut immobiliser une gouttelette.

  Données : $g = 9,81$ N·kg⁻¹ ; masse volumique de l’huile : $\rho = 900$ kg·m⁻³ ; volume d’une sphère de rayon $r$ : $V = \dfrac{4}{3}\pi r^3$. On néglige la poussée exercée par l’air.

  **Partie A. Une gouttelette immobile**

  On observe une gouttelette sphérique de rayon $r = 1,0 \times 10^{-6}$ m.

  1. Calculer le volume, la masse puis le poids de cette gouttelette.
  2. La gouttelette est immobile quand $U = 770$ V. Quelles sont les deux forces qui s’exercent sur elle ? Que peut-on dire de ces deux forces ?
  3. En déduire le sens de la force électrostatique, puis celui du champ électrostatique. Quelle plaque est reliée à la borne positive ?
  4. Calculer la valeur du champ électrostatique, puis la charge de la gouttelette.

  **Partie B. La quantification de la charge**

  Millikan répète la mesure avec de nombreuses gouttelettes. Voici quelques valeurs (en valeur absolue) :

  <div class="tableau-defilant">

  | Gouttelette | 1 | 2 | 3 | 4 | 5 |
  | --- | --- | --- | --- | --- | --- |
  | $\lvert q \rvert$ ($10^{-19}$ C) | $3,2$ | $6,4$ | $8,0$ | $11,2$ | $4,8$ |

  </div>

  5. Montrer que toutes ces charges sont des multiples entiers d’une même charge. Laquelle ?
  6. Pour une gouttelette portant un excès de $5$ électrons, de même rayon que celle de la partie A, quelle tension faudrait-il appliquer pour l’immobiliser ?

  **Partie C. Le rôle du poids**

  7. Pourquoi peut-on négliger le poids d’un électron dans un condensateur, alors qu’on ne peut pas négliger celui de la gouttelette ?

indices:
  - |
    Une gouttelette immobile est soumise à des forces qui se compensent.
  - |
    Pour une charge négative, la force est de sens opposé au champ ; le champ va de la plaque positive vers la plaque négative.
  - |
    À l’équilibre : $|q|\,\dfrac{U}{d} = m\,g$.

correction: |
  > **1. Démarche.** On calcule le volume de la sphère, puis $m = \rho V$, puis $P = mg$.

  $$
  V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi \times (1,0 \times 10^{-6})^3 \approx 4,19 \times 10^{-18}\ \text{m}^3
  $$

  $m = \rho\,V \approx 900 \times 4,19 \times 10^{-18} \approx 3,77 \times 10^{-15}$ kg et $P = m\,g \approx 3,77 \times 10^{-15} \times 9,81 \approx 3,70 \times 10^{-14}$ N.

  > **2. Démarche.** On fait l’inventaire des forces et on applique le principe d’inertie : un objet immobile est soumis à des forces qui se compensent.

  La gouttelette subit son **poids** $\vec{P}$, vertical et vers le bas, et la **force électrostatique** $\vec{F}$. Elle est immobile : ces deux forces se compensent, elles ont la même direction, la même valeur et des sens opposés.

  > **3. Démarche.** On déduit le sens de $\vec{F}$ de celui du poids, puis le sens de $\vec{E}$ du signe de la charge.

  $\vec{F}$ est verticale et dirigée **vers le haut**. La charge étant négative, le champ est de sens opposé à la force : il est dirigé **vers le bas**. Le champ allant de la plaque positive vers la plaque négative, c’est la plaque du **haut** qui est reliée à la borne positive.

  > **4. Démarche.** On calcule $E = \dfrac{U}{d}$, puis on écrit $|q|\,E = P$.

  $$
  E = \frac{U}{d} = \frac{770}{1,0 \times 10^{-2}} = 7,7 \times 10^{4}\ \text{V·m}^{-1}
  $$

  $$
  |q| = \frac{P}{E} \approx \frac{3,70 \times 10^{-14}}{7,7 \times 10^{4}} \approx 4,8 \times 10^{-19}\ \text{C}
  $$

  La gouttelette porte la charge $q \approx -4,8 \times 10^{-19}$ C.

  > **5. Démarche.** On cherche la plus grande charge dont toutes les valeurs sont des multiples entiers, en divisant chacune par $1,6 \times 10^{-19}$ C.

  $\dfrac{3,2}{1,6} = 2$ ; $\dfrac{6,4}{1,6} = 4$ ; $\dfrac{8,0}{1,6} = 5$ ; $\dfrac{11,2}{1,6} = 7$ ; $\dfrac{4,8}{1,6} = 3$.

  Toutes les charges sont des multiples entiers de $1,6 \times 10^{-19}$ C : c’est la **charge élémentaire** $e$. La gouttelette de la partie A portait $3$ électrons en excès. On ne peut pas prendre $3,2 \times 10^{-19}$ C comme unité, car $4,8$ n’en est pas un multiple entier.

  > **6. Démarche.** On écrit l’équilibre $|q|\,\dfrac{U}{d} = P$ et on isole $U$, avec $|q| = 5e$.

  $$
  U = \frac{P\,d}{|q|} \approx \frac{3,70 \times 10^{-14} \times 1,0 \times 10^{-2}}{5 \times 1,6 \times 10^{-19}} \approx 4,6 \times 10^{2}\ \text{V}
  $$

  Il faut environ $460$ V : plus la charge est grande, plus la tension nécessaire est faible.

  > **7. Démarche.** On compare les ordres de grandeur des masses et des charges.

  L’électron a une masse de l’ordre de $10^{-30}$ kg pour une charge $e$ : son poids est environ $10^{14}$ fois plus faible que la force électrostatique dans un tel champ. La gouttelette a une masse environ $10^{15}$ fois plus grande pour une charge de quelques $e$ seulement : son poids est du même ordre que la force électrostatique, et c’est justement cet équilibre qui permet la mesure.

  **À retenir.** L’expérience de Millikan montre que la charge électrique est quantifiée : toute charge est un multiple entier de $e = 1,6 \times 10^{-19}$ C. À l’équilibre dans un condensateur, $|q|\,\dfrac{U}{d} = mg$.
---
