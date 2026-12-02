---
titre: Démontrer et exploiter les formules des lentilles
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - lentilles-et-images
  - Théorème de Thalès (collège)
ordre: 4

enonce: |
  Une lentille mince convergente, de centre optique $O$, a pour foyers $F$ et $F'$, avec $\overline{OF'} = f'$. Un objet $AB$ perpendiculaire à l’axe ($A$ sur l’axe, $B$ au-dessus) est placé avant le foyer objet. On note $A'B'$ son image, et $I$ le point de la lentille situé à la même hauteur que $B$.

  **Partie A. Démonstrations**

  1. Faire un schéma montrant les rayons $(BO)$ et $(BI)$ et leur trajet après la lentille.
  2. En utilisant les triangles $OAB$ et $OA'B'$, justifier que $\dfrac{A'B'}{AB} = \dfrac{OA'}{OA}$.
  3. En utilisant les triangles $F'OI$ et $F'A'B'$, justifier que $\dfrac{A'B'}{AB} = \dfrac{F'A'}{OF'}$.
  4. En déduire la relation de conjugaison $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$ (on admettra que le passage aux mesures algébriques ne change pas les égalités obtenues).

  **Partie B. Une autre expression du grandissement**

  5. À partir de la relation de conjugaison, montrer que $\overline{OA'} = \dfrac{f' \times \overline{OA}}{f' + \overline{OA}}$, puis que $\gamma = \dfrac{f'}{f' + \overline{OA}}$.
  6. Vérifier cette formule avec $f' = 2,0$ cm et $\overline{OA} = -3,0$ cm.
  7. On pose $\overline{OA} = -x$, avec $x > f'$ (objet avant le foyer objet). Montrer que l’image est plus grande que l’objet si et seulement si $f' < x < 2f'$.

indices:
  - |
    Question 2 : les angles en $O$ sont opposés par le sommet, et les triangles sont rectangles en $A$ et $A'$. Question 3 : $OI = AB$, et les angles en $F'$ sont opposés par le sommet. Question 4 : écris $\overline{F'A'} = \overline{OA'} - \overline{OF'}$, égale les deux rapports, puis divise par $\overline{OA'}$.
  - |
    Question 5 : réduis $\dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$ au même dénominateur, puis inverse. Question 7 : avec $\overline{OA} = -x$, $\gamma = \dfrac{f'}{f' - x}$, qui est négatif ; l’image est plus grande si $|\gamma| > 1$, soit $f' > x - f'$.

correction: |
  > **1. Démarche.** On utilise deux rayons particuliers issus de $B$ : celui qui passe par $O$ (non dévié) et celui qui arrive parallèle à l’axe (il ressort en passant par $F'$). Ils se croisent en $B'$.

  Le rayon $(BO)$ traverse la lentille en ligne droite ; le rayon $(BI)$, parallèle à l’axe, ressort en passant par $F'$ ; ils se coupent en $B'$, sous l’axe. $A'$ est le point de l’axe à la verticale de $B'$.

  > **2. Démarche.** Deux triangles rectangles qui ont un angle aigu égal sont semblables : leurs côtés sont proportionnels.

  Les triangles $OAB$ et $OA'B'$ sont rectangles en $A$ et en $A'$, et leurs angles en $O$ sont opposés par le sommet, donc égaux. Ils sont semblables (configuration de Thalès « papillon »), d’où $\dfrac{A'B'}{AB} = \dfrac{OA'}{OA}$.

  > **3. Démarche.** Même raisonnement avec le sommet $F'$.

  Les triangles $F'OI$ et $F'A'B'$ sont rectangles en $O$ et en $A'$, avec des angles en $F'$ opposés par le sommet : ils sont semblables, d’où $\dfrac{A'B'}{OI} = \dfrac{F'A'}{F'O}$. Comme $OI = AB$ et $F'O = OF'$ : $\dfrac{A'B'}{AB} = \dfrac{F'A'}{OF'}$.

  > **4. Démarche.** On égale les deux expressions du même rapport, en mesures algébriques, puis on divise par $\overline{OA'}$.

  $$
  \frac{\overline{OA'}}{\overline{OA}} = \frac{\overline{OA'} - f'}{f'}.
  $$

  En divisant par $\overline{OA'}$ (non nul) : $\dfrac{1}{\overline{OA}} = \dfrac{1}{f'} - \dfrac{1}{\overline{OA'}}$, soit $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$.

  > **5. Démarche.** On isole $\dfrac{1}{\overline{OA'}}$, on réduit au même dénominateur et on inverse ; puis on divise par $\overline{OA}$.

  $$
  \frac{1}{\overline{OA'}} = \frac{1}{f'} + \frac{1}{\overline{OA}} = \frac{\overline{OA} + f'}{f' \times \overline{OA}}, \qquad \text{donc} \qquad \overline{OA'} = \frac{f' \times \overline{OA}}{f' + \overline{OA}}.
  $$

  Alors $\gamma = \dfrac{\overline{OA'}}{\overline{OA}} = \dfrac{f'}{f' + \overline{OA}}$.

  > **6. Démarche.** On remplace et on compare au résultat connu ($\gamma = -2$ pour cette configuration).

  $\gamma = \dfrac{2,0}{2,0 - 3,0} = -2,0$ : l’image est renversée et deux fois plus grande, comme sur le schéma du cours.

  > **7. Démarche.** On exprime $\gamma$ en fonction de $x$, on étudie son signe, puis on traduit $|\gamma| > 1$.

  $\gamma = \dfrac{f'}{f' - x}$. Comme $x > f'$, le dénominateur est négatif : $\gamma < 0$ et $|\gamma| = \dfrac{f'}{x - f'}$. L’image est plus grande que l’objet si et seulement si $\dfrac{f'}{x - f'} > 1$, c’est-à-dire $f' > x - f'$ (car $x - f' > 0$), soit $x < 2f'$. Avec $x > f'$ : $f' < x < 2f'$.

  **À retenir.** La relation de conjugaison et le grandissement se démontrent avec deux paires de triangles semblables, lues sur la construction de l’image. En combinant les deux formules, on obtient d’autres expressions utiles, comme $\gamma = \dfrac{f'}{f' + \overline{OA}}$.
---
