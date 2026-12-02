---
titre: La méthode de Bessel
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - lentilles-et-images
  - Second degré (mathématiques, Première)
ordre: 5

enonce: |
  On fixe un objet lumineux et un écran sur un banc d’optique, à une distance $D$ l’un de l’autre. Entre les deux, on déplace une lentille convergente de distance focale $f'$, et l’on cherche les positions de la lentille pour lesquelles l’image est nette sur l’écran. On note $x$ la distance entre l’objet et la lentille ($x > 0$).

  **Partie A. Une condition sur la distance objet-écran**

  1. Exprimer $\overline{OA}$ et $\overline{OA'}$ en fonction de $x$ et de $D$.
  2. Montrer que l’image est nette sur l’écran si et seulement si $x^2 - Dx + Df' = 0$.
  3. En déduire qu’on ne peut obtenir une image nette que si $D \geq 4f'$.
  4. On prend $f' = 20$ cm. Peut-on obtenir une image nette sur un écran placé à $70$ cm de l’objet ? à $1,0$ m ?

  **Partie B. Mesurer une distance focale**

  On suppose $D > 4f'$. L’équation de la question 2 a alors deux solutions $x_1 < x_2$.

  5. Montrer que $x_1 + x_2 = D$ et que la distance $d = x_2 - x_1$ entre les deux positions de la lentille vérifie $d^2 = D^2 - 4Df'$.
  6. En déduire que $f' = \dfrac{D^2 - d^2}{4D}$.
  7. Avec $D = 100$ cm, on trouve deux positions nettes distantes de $d = 60$ cm. Calculer $f'$, puis les deux positions de la lentille.
  8. Calculer le grandissement dans chacune des deux positions. Que remarque-t-on ?

indices:
  - |
    La lentille est à la distance $x$ après l’objet, et l’écran à la distance $D - x$ après la lentille : $\overline{OA} = -x$ et $\overline{OA'} = D - x$. Remplace dans la relation de conjugaison et multiplie par $x(D - x)f'$.
  - |
    Question 3 : une équation du second degré a des solutions réelles si et seulement si son discriminant est positif ou nul. Question 5 : $x_{1,2} = \dfrac{D \mp \sqrt{\Delta}}{2}$. Question 8 : $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$.

correction: |
  > **1. Démarche.** L’objet est avant la lentille (mesure négative), l’écran après (mesure positive), et les deux distances ont pour somme $D$.

  $\overline{OA} = -x$ et $\overline{OA'} = D - x$ (avec $0 < x < D$).

  > **2. Démarche.** On remplace dans la relation de conjugaison et on chasse les dénominateurs.

  $$
  \frac{1}{D - x} - \frac{1}{-x} = \frac{1}{f'} \iff \frac{x + (D - x)}{x(D - x)} = \frac{1}{f'} \iff Df' = x(D - x) \iff x^2 - Dx + Df' = 0.
  $$

  > **3. Démarche.** Discriminant de l’équation du second degré en $x$.

  $\Delta = D^2 - 4Df' = D(D - 4f')$. Comme $D > 0$, il y a des solutions si et seulement si $D - 4f' \geq 0$, c’est-à-dire $D \geq 4f'$. (Les solutions sont alors positives et inférieures à $D$, car leur somme vaut $D$ et leur produit $Df' > 0$.)

  > **4. Démarche.** On compare $D$ à $4f' = 80$ cm.

  - $D = 70$ cm $< 80$ cm : aucune position ne donne d’image nette.
  - $D = 100$ cm $> 80$ cm : il existe deux positions qui donnent une image nette.

  > **5. Démarche.** On écrit les deux solutions avec le discriminant.

  $x_1 = \dfrac{D - \sqrt{\Delta}}{2}$ et $x_2 = \dfrac{D + \sqrt{\Delta}}{2}$, donc $x_1 + x_2 = D$ et $d = x_2 - x_1 = \sqrt{\Delta}$, d’où $d^2 = D^2 - 4Df'$.

  > **6. Démarche.** On isole $f'$.

  $4Df' = D^2 - d^2$, donc $f' = \dfrac{D^2 - d^2}{4D}$.

  > **7. Démarche.** Application numérique, puis positions avec $x_{1,2} = \dfrac{D \mp d}{2}$.

  $f' = \dfrac{100^2 - 60^2}{4 \times 100} = \dfrac{6\,400}{400} = 16$ cm. Les positions sont $x_1 = \dfrac{100 - 60}{2} = 20$ cm et $x_2 = \dfrac{100 + 60}{2} = 80$ cm.

  Vérification pour $x_1$ : $\dfrac{1}{80} + \dfrac{1}{20} = \dfrac{5}{80} = \dfrac{1}{16}$.

  > **8. Démarche.** $\gamma = \dfrac{\overline{OA'}}{\overline{OA}} = \dfrac{D - x}{-x}$ pour chaque position.

  - Pour $x_1 = 20$ cm : $\gamma_1 = \dfrac{80}{-20} = -4,0$ (image agrandie).
  - Pour $x_2 = 80$ cm : $\gamma_2 = \dfrac{20}{-80} = -0,25$ (image réduite).

  On remarque que $\gamma_1 \times \gamma_2 = 1$ : les deux positions sont symétriques, l’objet et l’écran échangeant leurs rôles (retour inverse de la lumière).

  **À retenir.** Pour une distance objet-écran $D$ fixée, une image nette n’existe que si $D \geq 4f'$. La méthode de Bessel mesure $f'$ à partir de deux distances faciles à mesurer : $f' = \dfrac{D^2 - d^2}{4D}$, sans avoir à repérer précisément le centre de la lentille.
---
