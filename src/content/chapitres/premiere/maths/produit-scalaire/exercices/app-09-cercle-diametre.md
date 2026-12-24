---
titre: Cercle de diamètre donné
type: application
notion: 'Cercle de diamètre $[AB]$'
difficulte: Moyen
ordre: 9

enonce: |
  Le plan est muni d’un repère orthonormé. On donne $A(1\,;\,2)$ et $B(5\,;\,4)$.

  1. Déterminer l’ensemble des points $M(x\,;\,y)$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.
  2. Donner son centre et son rayon.

indices:
  - |
    Piste générale : cet ensemble est le cercle de diamètre $[AB]$. Calcule $\overrightarrow{MA}(1 - x\,;\,2 - y)$ et $\overrightarrow{MB}(5 - x\,;\,4 - y)$.
  - |
    Plus précis : après développement, regroupe les termes en $x$ et en $y$ et mets sous forme canonique.

correction: |
  > **1. Démarche.** On traduit la condition avec les coordonnées de $M(x\,;\,y)$. On obtient une équation en $x$ et $y$, que l’on met sous la forme $(x - a)^2 + (y - b)^2 = R^2$ pour reconnaître un cercle.

  **Étape 1 : vecteurs.** $\overrightarrow{MA}$ a pour coordonnées $(1 - x\,;\,2 - y)$ et $\overrightarrow{MB}$ a pour coordonnées $(5 - x\,;\,4 - y)$.

  **Étape 2 : produit scalaire.**

  $$
  \begin{aligned}
  \overrightarrow{MA} \cdot \overrightarrow{MB} &= (1 - x)(5 - x) + (2 - y)(4 - y) \\
  &= 5 - 6x + x^2 + 8 - 6y + y^2 \\
  &= x^2 - 6x + y^2 - 6y + 13.
  \end{aligned}
  $$

  **Étape 3 : formes canoniques.** On fait apparaître deux carrés : $x^2 - 6x = (x - 3)^2 - 9$ et $y^2 - 6y = (y - 3)^2 - 9$. Donc

  $$
  \begin{aligned}
  & \overrightarrow{MA} \cdot \overrightarrow{MB} = 0 \\
  \iff\ & (x - 3)^2 - 9 + (y - 3)^2 - 9 + 13 = 0 \\
  \iff\ & (x - 3)^2 + (y - 3)^2 = 5.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des points $M$ est un cercle : c’est le cercle de diamètre $[AB]$.

  > **2. Démarche.** On lit le centre et le rayon sur l’équation $(x - a)^2 + (y - b)^2 = R^2$. Attention : le membre de droite est le **carré** du rayon.

  Le centre est $I(3\,;\,3)$ et $R^2 = 5$, donc $R = \sqrt{5}$.

  *Vérification :* le milieu de $[AB]$ est $\left(\dfrac{1 + 5}{2}\,;\,\dfrac{2 + 4}{2}\right) = (3\,;\,3)$. De plus $AB = \sqrt{4^2 + 2^2} = \sqrt{20} = 2\sqrt{5}$, et la moitié est bien $\sqrt{5}$.

  **À retenir.** L’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ est toujours le cercle de diamètre $[AB]$ : l’angle $\widehat{AMB}$ est droit pour tout point $M$ du cercle, distinct de $A$ et de $B$.
---
