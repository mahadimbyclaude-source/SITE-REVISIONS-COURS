---
titre: Quand un quotient est-il réel ou imaginaire pur
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - nombres-complexes-algebrique
  - Produit scalaire (Première)
ordre: 2

enonce: |
  Pour tout nombre complexe $z \neq 1$, on pose

  $$
  Z = \frac{z + \mathrm{i}}{z - 1}.
  $$

  1. Calculer $Z$ pour $z = 2 + \mathrm{i}$, puis pour $z = 0$.
  2. On écrit $z = x + \mathrm{i}y$, avec $x$ et $y$ réels et $(x\,;\,y) \neq (1\,;\,0)$. Montrer que

     $$
     Z = \frac{x^2 + y^2 - x + y}{(x - 1)^2 + y^2} + \mathrm{i}\,\frac{x - y - 1}{(x - 1)^2 + y^2}.
     $$

  3. Dans un repère orthonormé, on associe à $z = x + \mathrm{i}y$ le point $M(x\,;\,y)$. Déterminer l’ensemble $\mathcal{D}$ des points $M$ pour lesquels $Z$ est un réel.
  4. Montrer que $Z$ est imaginaire pur si et seulement si $\left(x - \dfrac{1}{2}\right)^2 + \left(y + \dfrac{1}{2}\right)^2 = \dfrac{1}{2}$, avec $z \neq 1$. En déduire la nature de l’ensemble $\mathcal{C}$ des points $M$ correspondants.
  5. Existe-t-il un nombre complexe $z$ pour lequel $Z = 0$ ? Justifier en utilisant les questions 3 et 4.

indices:
  - |
    Pour la question 2, multiplie le numérateur et le dénominateur de $Z$ par le conjugué du dénominateur, $(x - 1) - \mathrm{i}y$.
  - |
    $Z$ est réel si et seulement si sa partie imaginaire est nulle, et imaginaire pur si et seulement si sa partie réelle est nulle. Pense à exclure le point $(1\,;\,0)$.
  - |
    Pour la question 4, utilise $x^2 - x = \left(x - \dfrac{1}{2}\right)^2 - \dfrac{1}{4}$ et de même pour $y^2 + y$. Pour la question 5, $Z = 0$ signifie que $Z$ est à la fois réel et imaginaire pur.

correction: |
  > **1. Démarche.** On remplace $z$ et on met le quotient sous forme algébrique.

  **Pour $z = 2 + \mathrm{i}$.**

  $$
  \begin{aligned}
  Z &= \frac{2 + \mathrm{i} + \mathrm{i}}{2 + \mathrm{i} - 1} \\
  &= \frac{2 + 2\mathrm{i}}{1 + \mathrm{i}} \\
  &= \frac{2(1 + \mathrm{i})}{1 + \mathrm{i}} \\
  &= 2.
  \end{aligned}
  $$

  **Pour $z = 0$.**

  $$
  Z = \frac{0 + \mathrm{i}}{0 - 1} = -\mathrm{i}.
  $$

  > **2. Démarche.** Le dénominateur $z - 1 = (x - 1) + \mathrm{i}y$ a pour conjugué $(x - 1) - \mathrm{i}y$. On multiplie en haut et en bas par ce conjugué, et on développe le numérateur.

  **Étape 1 : numérateur et dénominateur.** Avec $z = x + \mathrm{i}y$ :

  $$
  \begin{aligned}
  z + \mathrm{i} &= x + \mathrm{i}(y + 1) \\
  z - 1 &= (x - 1) + \mathrm{i}y
  \end{aligned}
  $$

  **Étape 2 : multiplication par le conjugué.** Le conjugué de $z - 1$ est $(x - 1) - \mathrm{i}y$. Le dénominateur devient $(x - 1)^2 + y^2$, qui n’est pas nul car $(x\,;\,y) \neq (1\,;\,0)$. Le numérateur devient :

  $$
  \begin{aligned}
  &\ \big(x + \mathrm{i}(y + 1)\big)\big((x - 1) - \mathrm{i}y\big) \\
  =&\ x(x - 1) - \mathrm{i}xy + \mathrm{i}(y + 1)(x - 1) + y(y + 1) \\
  =&\ \left(x^2 - x + y^2 + y\right) + \mathrm{i}\big((y + 1)(x - 1) - xy\big).
  \end{aligned}
  $$

  **Étape 3 : partie imaginaire.**

  $$
  \begin{aligned}
  (y + 1)(x - 1) - xy &= xy - y + x - 1 - xy \\
  &= x - y - 1.
  \end{aligned}
  $$

  **Conclusion.** On divise par le réel $(x - 1)^2 + y^2$ :

  $$
  Z = \frac{x^2 + y^2 - x + y}{(x - 1)^2 + y^2} + \mathrm{i}\,\frac{x - y - 1}{(x - 1)^2 + y^2}.
  $$

  > **3. Démarche.** $Z$ est réel si et seulement si sa partie imaginaire est nulle, c’est-à-dire si son numérateur $x - y - 1$ est nul.

  **Étape 1 : condition.** $Z$ est réel si et seulement si sa partie imaginaire est nulle, avec $(x\,;\,y) \neq (1\,;\,0)$ :

  $$
  x - y - 1 = 0 \iff y = x - 1.
  $$

  **Étape 2 : point exclu.** Le point $(1\,;\,0)$ vérifie $0 = 1 - 1$ : il est sur cette droite, il faut le retirer.

  **Conclusion.** $\mathcal{D}$ est la droite d’équation $y = x - 1$, privée du point de coordonnées $(1\,;\,0)$.

  *Vérification :* le point $(2\,;\,1)$, associé à $z = 2 + \mathrm{i}$, est sur cette droite, et on a trouvé $Z = 2$ à la question 1.

  > **4. Démarche.** $Z$ est imaginaire pur si et seulement si sa partie réelle est nulle. On met l’équation obtenue sous forme canonique pour reconnaître un cercle.

  **Étape 1 : condition.** $Z$ est imaginaire pur si et seulement si sa partie réelle est nulle : $x^2 - x + y^2 + y = 0$, avec $z \neq 1$.

  **Étape 2 : forme canonique.**

  $$
  \begin{aligned}
  x^2 - x &= \left(x - \frac{1}{2}\right)^2 - \frac{1}{4} \\
  y^2 + y &= \left(y + \frac{1}{2}\right)^2 - \frac{1}{4}
  \end{aligned}
  $$

  La condition devient :

  $$
  \begin{aligned}
  \left(x - \frac{1}{2}\right)^2 + \left(y + \frac{1}{2}\right)^2 &= \frac{1}{4} + \frac{1}{4} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  **Étape 3 : nature de l’ensemble.** C’est l’équation du cercle de centre $\Omega\left(\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$ et de rayon $\sqrt{\dfrac{1}{2}} = \dfrac{\sqrt{2}}{2}$. Le point $(1\,;\,0)$ est sur ce cercle, car $1 - 1 + 0 + 0 = 0$ : il faut le retirer.

  **Conclusion.** $\mathcal{C}$ est le cercle de centre $\Omega\left(\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$ et de rayon $\dfrac{\sqrt{2}}{2}$, privé du point $(1\,;\,0)$.

  *Vérification :* l’origine, associée à $z = 0$, est sur ce cercle, et on a bien trouvé $Z = -\mathrm{i}$.

  > **5. Démarche.** $Z = 0$ si et seulement si $Z$ est à la fois réel et imaginaire pur, donc si $M$ appartient à $\mathcal{D}$ et à $\mathcal{C}$. On cherche les points d’intersection.

  **Étape 1 : traduction.** $Z = 0$ si et seulement si $Z$ est à la fois réel et imaginaire pur, donc si $M$ appartient à $\mathcal{D}$ et à $\mathcal{C}$.

  **Étape 2 : intersection.** On remplace $y$ par $x - 1$ dans l’équation du cercle :

  $$
  \begin{aligned}
  x^2 - x + (x - 1)^2 + (x - 1) &= 2x^2 - 2x \\
  &= 2x(x - 1).
  \end{aligned}
  $$

  $$
  \begin{aligned}
  & \begin{cases} y = x - 1 \\ x^2 - x + y^2 + y = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = x - 1 \\ 2x(x - 1) = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 0 \\ y = -1 \end{cases} \ \text{ou}\ \begin{cases} x = 1 \\ y = 0 \end{cases}
  \end{aligned}
  $$

  **Étape 3 : valeur interdite.** Le point $(1\,;\,0)$ est exclu. Il reste $(0\,;\,-1)$.

  **Conclusion.** Oui, il existe un seul nombre complexe tel que $Z = 0$ : $z = -\mathrm{i}$.

  *Vérification :* $\dfrac{-\mathrm{i} + \mathrm{i}}{-\mathrm{i} - 1} = 0$.

  **À retenir.** Pour savoir quand un quotient est réel ou imaginaire pur, on le met sous forme algébrique avec le conjugué du dénominateur, puis on écrit « partie imaginaire nulle » ou « partie réelle nulle ». On obtient une équation en $x$ et $y$ : droite, cercle… sans oublier les valeurs interdites. La réponse à la question 5 se voyait aussi directement : $Z = 0$ quand le numérateur $z + \mathrm{i}$ est nul.
---
