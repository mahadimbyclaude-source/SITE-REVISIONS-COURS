---
titre: Estimer la constante d’Avogadro avec une goutte d’huile
type: controle
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - quantite-de-matiere
  - Aire d’un disque (maths)
ordre: 5

enonce: |
  Au XVIIIe siècle, Benjamin Franklin observe qu’une cuillerée d’huile versée sur un étang s’étale sur une très grande surface, puis s’arrête. On a compris plus tard pourquoi : l’huile forme une couche dont l’épaisseur est celle d’**une seule molécule**. Cette expérience permet d’estimer la taille des molécules, et même la constante d’Avogadro.

  On la refait au laboratoire avec de l’acide oléique $\mathrm{C_{18}H_{34}O_2}$, une huile.

  - On prépare une solution d’acide oléique dans l’éthanol contenant $1,0$ mL d’acide oléique pour $1\,000$ mL de solution.
  - On dépose une goutte de cette solution, de volume $0,020$ mL, à la surface d’une cuve d’eau saupoudrée de talc. L’éthanol se dissout dans l’eau, et l’acide oléique forme une tache circulaire de diamètre $D = 11,3$ cm, épaisse d’une seule molécule.

  Données : masses molaires atomiques, en g·mol⁻¹ : $\mathrm{H} : 1,0$ ; $\mathrm{C} : 12,0$ ; $\mathrm{O} : 16,0$ ; masse volumique de l’acide oléique : $\rho = 0,89$ g·mL⁻¹ ; $1$ mL $= 1$ cm³ ; $1$ cm $= 10^{7}$ nm.

  **Partie A. Ce que contient la tache**

  1. Montrer que le volume d’acide oléique déposé est $V = 2,0 \times 10^{-5}$ mL.
  2. Calculer la masse molaire de l’acide oléique, puis la quantité de matière $n$ d’acide oléique déposée.

  **Partie B. La taille d’une molécule**

  3. Calculer l’aire $S$ de la tache, puis son épaisseur $e$, en cm et en nanomètres. Que représente cette épaisseur ?

  **Partie C. Compter les molécules**

  4. Premier modèle : on représente chaque molécule par un cube d’arête $e$.
     1. Calculer le volume d’une molécule, puis le nombre $N$ de molécules dans la tache.
     2. En déduire une estimation de la constante d’Avogadro. Comparer avec la valeur $6,02 \times 10^{23}$ mol⁻¹.
  5. Second modèle : les molécules d’acide oléique sont en réalité allongées et se tiennent debout à la surface de l’eau. On les représente par des pavés droits de hauteur $e$ et de base carrée de côté $\dfrac{e}{4}$. Reprendre la question 4 avec ce modèle.
  6. Conclure sur l’intérêt et les limites de cette expérience.

indices:
  - |
    La solution est diluée $1\,000$ fois : la goutte contient $1\,000$ fois moins d’acide oléique que son volume. Pour la quantité de matière d’un liquide, $n = \dfrac{\rho \times V}{M}$. La tache est un cylindre très plat : son volume vaut $V = S \times e$, avec $S = \pi \times \left(\dfrac{D}{2}\right)^2$.
  - |
    Le nombre de molécules est le volume total divisé par le volume d’une molécule. Ensuite, $N_\mathrm{A} = \dfrac{N}{n}$, puisque $N = n \times N_\mathrm{A}$. Dans le second modèle, une molécule a un volume $e \times \left(\dfrac{e}{4}\right)^2 = \dfrac{e^3}{16}$.

correction: |
  > **1. Démarche.** La goutte est un prélèvement de la solution : elle contient la même proportion d’acide oléique que la solution, c’est-à-dire $1,0$ mL d’acide pour $1\,000$ mL de solution.

  $$
  V = 0,020 \times \frac{1,0}{1\,000} = 2,0 \times 10^{-5}\ \text{mL}.
  $$

  > **2. Démarche.** Pour un liquide pur dont on connaît le volume, on passe par la masse : $m = \rho \times V$, puis $n = \dfrac{m}{M}$.

  $M(\mathrm{C_{18}H_{34}O_2}) = 18 \times 12,0 + 34 \times 1,0 + 2 \times 16,0 = 282,0$ g·mol⁻¹, donc :

  $$
  n = \frac{\rho \times V}{M} = \frac{0,89 \times 2,0 \times 10^{-5}}{282,0} \approx 6,3 \times 10^{-8}\ \text{mol}.
  $$

  > **3. Démarche.** La tache est un cylindre très plat, de base un disque de diamètre $D$ et de hauteur $e$. Son volume est $V = S \times e$, donc $e = \dfrac{V}{S}$. On travaille en cm et en cm³ ($1$ mL $= 1$ cm³).

  $$
  S = \pi \times \left(\frac{11,3}{2}\right)^2 \approx 1,0 \times 10^{2}\ \text{cm}^2
  $$

  $$
  e = \frac{V}{S} \approx \frac{2,0 \times 10^{-5}}{100} = 2,0 \times 10^{-7}\ \text{cm}.
  $$

  En nanomètres : $e \approx 2,0 \times 10^{-7} \times 10^{7} = 2,0$ nm. Comme la couche n’a qu’une molécule d’épaisseur, $e$ est la **hauteur d’une molécule** d’acide oléique : environ deux milliardièmes de mètre.

  > **4.a. Démarche.** Les molécules remplissent tout le volume de la tache. Leur nombre est donc le volume total divisé par le volume d’une molécule, ici un cube d’arête $e$.

  $$
  v = e^3 = \left(2,0 \times 10^{-7}\right)^3 = 8,0 \times 10^{-21}\ \text{cm}^3
  $$

  $$
  N = \frac{V}{v} = \frac{2,0 \times 10^{-5}}{8,0 \times 10^{-21}} = 2,5 \times 10^{15}.
  $$

  Avec ce modèle, la tache contiendrait environ $2,5 \times 10^{15}$ molécules.

  > **4.b. Démarche.** On connaît maintenant le nombre de molécules $N$ (question 4.a) et leur quantité de matière $n$ (question 2). Comme $N = n \times N_\mathrm{A}$, on obtient $N_\mathrm{A} = \dfrac{N}{n}$ : c’est le nombre d’entités dans une mole.

  $$
  N_\mathrm{A} \approx \frac{2,5 \times 10^{15}}{6,31 \times 10^{-8}} \approx 4 \times 10^{22}\ \text{mol}^{-1}.
  $$

  C’est environ $15$ fois moins que la vraie valeur, $6,02 \times 10^{23}$ mol⁻¹. L’ordre de grandeur est très grand, comme prévu, mais l’estimation est nettement trop faible : le modèle du cube surestime le volume d’une molécule.

  > **5. Démarche.** On garde le même raisonnement ; seul le volume d’une molécule change. Une molécule plus fine occupe moins de place, donc il en faut plus pour remplir la tache.

  $$
  v = e \times \left(\frac{e}{4}\right)^2 = \frac{e^3}{16} = \frac{8,0 \times 10^{-21}}{16} = 5,0 \times 10^{-22}\ \text{cm}^3
  $$

  $$
  N = \frac{V}{v} = \frac{2,0 \times 10^{-5}}{5,0 \times 10^{-22}} = 4,0 \times 10^{16}.
  $$

  $$
  N_\mathrm{A} \approx \frac{4,0 \times 10^{16}}{6,31 \times 10^{-8}} \approx 6 \times 10^{23}\ \text{mol}^{-1}.
  $$

  On retrouve presque la vraie valeur, à environ $5\,\%$ près.

  > **6. Démarche.** On fait le bilan : ce que l’expérience permet d’obtenir, ce qui limite sa précision, et ce que montre la comparaison des deux modèles.

  - **Intérêt** : avec une simple goutte d’huile et une règle, on accède à la taille d’une molécule (environ $2$ nm) et à l’ordre de grandeur de la constante d’Avogadro, c’est-à-dire au nombre d’entités dans une mole.
  - **Limites** : les données sont peu précises (deux chiffres significatifs, diamètre d’une tache aux bords irréguliers), et surtout le résultat dépend beaucoup du modèle choisi pour la forme des molécules : un facteur $16$ sépare les deux estimations. Il faut une information supplémentaire sur la forme des molécules pour obtenir une bonne valeur.

  **À retenir.** $N = n \times N_\mathrm{A}$ relie un nombre d’entités, qu’on peut estimer à l’échelle microscopique, à une quantité de matière, qu’on mesure à notre échelle. Cette relation permet de « peser » ou de « compter » des molécules qu’on ne voit pas, à condition de bien choisir son modèle.
---
