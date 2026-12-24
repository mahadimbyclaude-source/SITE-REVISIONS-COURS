---
titre: Lignes de niveau
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - produit-scalaire
  - second-degre
ordre: 2

enonce: |
  Dans un repère orthonormé, on donne $A(-2\,;\,0)$ et $B(4\,;\,0)$. On cherche les ensembles de points $M(x\,;\,y)$ vérifiant chaque condition.

  1. Déterminer l’ensemble $\Gamma_1$ des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = -5$. On précisera sa nature, son centre et son rayon.
  2. Déterminer l’ensemble $\Delta$ des points $M$ tels que $MA^2 - MB^2 = 12$. On précisera sa nature.
  3. Déterminer les points d’intersection de $\Gamma_1$ et $\Delta$.
  4. Montrer que l’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = -10$ est vide.

indices:
  - |
    Piste générale : écris $\overrightarrow{MA}(-2 - x\,;\,-y)$ et $\overrightarrow{MB}(4 - x\,;\,-y)$ puis développe.
  - |
    Plus précis : pour $\Delta$, $MA^2 = (x + 2)^2 + y^2$ et $MB^2 = (x - 4)^2 + y^2$ : les termes en $y^2$ s’annulent.
  - |
    Pour la question 3, remplace $x$ par la valeur trouvée à la question 2 dans l’équation du cercle et résous un trinôme en $y$. Pour la question 4, une somme de carrés ne peut pas valoir un nombre strictement négatif.

correction: |
  > **1. Démarche.** On traduit la condition avec $M(x\,;\,y)$, puis on met l’équation sous forme canonique pour reconnaître l’ensemble.

  **Étape 1 : vecteurs.** $\overrightarrow{MA}$ a pour coordonnées $(-2 - x\,;\,-y)$ et $\overrightarrow{MB}$ a pour coordonnées $(4 - x\,;\,-y)$.

  **Étape 2 : produit scalaire.**

  $$
  \begin{aligned}
  \overrightarrow{MA} \cdot \overrightarrow{MB} &= (-2 - x)(4 - x) + (-y) \times (-y) \\
  &= -8 + 2x - 4x + x^2 + y^2 \\
  &= x^2 - 2x - 8 + y^2.
  \end{aligned}
  $$

  **Étape 3 : équation.** On utilise $x^2 - 2x = (x - 1)^2 - 1$ :

  $$
  \begin{aligned}
  & \overrightarrow{MA} \cdot \overrightarrow{MB} = -5 \\
  \iff\ & x^2 - 2x - 8 + y^2 = -5 \\
  \iff\ & (x - 1)^2 - 1 - 8 + y^2 = -5 \\
  \iff\ & (x - 1)^2 + y^2 = 4.
  \end{aligned}
  $$

  **Conclusion.** $\Gamma_1$ est le **cercle** de centre $\Omega(1\,;\,0)$, qui est le milieu de $[AB]$, et de rayon $\sqrt{4} = 2$.

  > **2. Démarche.** On écrit $MA^2$ et $MB^2$ avec les coordonnées. Les termes en $y^2$ et en $x^2$ vont se simplifier : on doit donc trouver une droite.

  **Étape 1 : distances au carré.** $MA^2 = (x + 2)^2 + y^2$ et $MB^2 = (x - 4)^2 + y^2$.

  **Étape 2 : différence.**

  $$
  \begin{aligned}
  MA^2 - MB^2 &= (x + 2)^2 + y^2 - (x - 4)^2 - y^2 \\
  &= x^2 + 4x + 4 - (x^2 - 8x + 16) \\
  &= 12x - 12.
  \end{aligned}
  $$

  **Étape 3 : équation.** $12x - 12 = 12 \iff 12x = 24 \iff x = 2$.

  **Conclusion.** $\Delta$ est la **droite** d’équation $x = 2$. Elle est verticale, donc perpendiculaire à $(AB)$, qui est l’axe des abscisses.

  > **3. Démarche.** Un point commun vérifie les deux équations à la fois : on résout un système. Comme $x$ est connu, on le remplace dans l’équation du cercle.

  $$
  \begin{aligned}
  & \begin{cases} x = 2 \\ (x - 1)^2 + y^2 = 4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 2 \\ 1 + y^2 = 4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 2 \\ y^2 = 3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 2 \\ y = \sqrt{3} \ \text{ou}\ y = -\sqrt{3} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $\Gamma_1$ et $\Delta$ se coupent en deux points, $(2\,;\,\sqrt{3})$ et $(2\,;\,-\sqrt{3})$. Ils sont symétriques par rapport à l’axe des abscisses.

  > **4. Démarche.** On reprend l’expression de la question 1 et on montre que l’équation obtenue est impossible.

  $$
  \begin{aligned}
  & \overrightarrow{MA} \cdot \overrightarrow{MB} = -10 \\
  \iff\ & (x - 1)^2 - 9 + y^2 = -10 \\
  \iff\ & (x - 1)^2 + y^2 = -1.
  \end{aligned}
  $$

  Le membre de gauche est une somme de deux carrés : il est toujours positif ou nul. Il ne peut pas être égal à $-1$.

  **Conclusion.** Aucun point ne convient : l’ensemble est vide.

  **À retenir.** L’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = k$ est un cercle centré au milieu de $[AB]$, un seul point ou l’ensemble vide. L’ensemble défini par $MA^2 - MB^2 = k$ est une droite perpendiculaire à $(AB)$.
---
