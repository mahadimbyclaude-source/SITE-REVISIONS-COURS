---
titre: Ajuster des équations de combustion
type: application
notion: Équation de combustion
difficulte: Facile
ordre: 7

enonce: |
  1. Écrire l’équation de la combustion complète de chacun des combustibles suivants dans le dioxygène.

     - a. le propane $\mathrm{C_3H_8}$ (gaz des réchauds de camping) ;
     - b. le pentane $\mathrm{C_5H_{12}}$ ;
     - c. l’octane $\mathrm{C_8H_{18}}$ (constituant de l’essence) ;
     - d. le méthanol $\mathrm{CH_4O}$ ;
     - e. le propan-1-ol $\mathrm{C_3H_8O}$.

  2. Montrer que la combustion complète d’une mole d’un alcane $\mathrm{C}_n\mathrm{H}_{2n+2}$ consomme $\dfrac{3n + 1}{2}$ moles de dioxygène.

indices:
  - |
    Ajuste le carbone avec $\mathrm{CO_2}$, puis l’hydrogène avec $\mathrm{H_2O}$, et l’oxygène en dernier avec $\mathrm{O_2}$.
  - |
    Si le coefficient de $\mathrm{O_2}$ n’est pas entier, multiplie tous les coefficients par $2$. Pour un alcool, n’oublie pas l’atome d’oxygène qu’il contient.

correction: |
  > **1. Démarche.** Pour chaque combustible : autant de $\mathrm{CO_2}$ que d’atomes de carbone, deux fois moins de $\mathrm{H_2O}$ que d’atomes d’hydrogène, puis on compte les atomes d’oxygène à droite pour trouver le nombre de $\mathrm{O_2}$.

  a. $3$ C donnent $3\,\mathrm{CO_2}$ ; $8$ H donnent $4\,\mathrm{H_2O}$. À droite : $6 + 4 = 10$ atomes O, soit $5\,\mathrm{O_2}$.

  $$
  \mathrm{C_3H_8 + 5\,O_2 \longrightarrow 3\,CO_2 + 4\,H_2O}
  $$

  b. $5\,\mathrm{CO_2}$ et $6\,\mathrm{H_2O}$ ; à droite $10 + 6 = 16$ atomes O, soit $8\,\mathrm{O_2}$.

  $$
  \mathrm{C_5H_{12} + 8\,O_2 \longrightarrow 5\,CO_2 + 6\,H_2O}
  $$

  c. $8\,\mathrm{CO_2}$ et $9\,\mathrm{H_2O}$ ; à droite $16 + 9 = 25$ atomes O, ce qui demanderait $12,5$ molécules de $\mathrm{O_2}$. On double tous les coefficients :

  $$
  \mathrm{2\,C_8H_{18} + 25\,O_2 \longrightarrow 16\,CO_2 + 18\,H_2O}
  $$

  d. $1\,\mathrm{CO_2}$ et $2\,\mathrm{H_2O}$ ; à droite $2 + 2 = 4$ atomes O, dont $1$ apporté par le méthanol : il en faut $3$, soit $1,5$ molécule de $\mathrm{O_2}$. On double :

  $$
  \mathrm{2\,CH_4O + 3\,O_2 \longrightarrow 2\,CO_2 + 4\,H_2O}
  $$

  e. $3\,\mathrm{CO_2}$ et $4\,\mathrm{H_2O}$ ; à droite $6 + 4 = 10$ atomes O, dont $1$ apporté par l’alcool : il en faut $9$, soit $4,5$ molécules de $\mathrm{O_2}$. On double :

  $$
  \mathrm{2\,C_3H_8O + 9\,O_2 \longrightarrow 6\,CO_2 + 8\,H_2O}
  $$

  > **2. Démarche.** On applique la même méthode avec des lettres : $n$ atomes de carbone, $2n + 2$ atomes d’hydrogène.

  Une mole d’alcane donne $n$ moles de $\mathrm{CO_2}$ et $\dfrac{2n + 2}{2} = n + 1$ moles de $\mathrm{H_2O}$. Les produits contiennent $2n + (n + 1) = 3n + 1$ moles d’atomes O, apportées par $\dfrac{3n + 1}{2}$ moles de $\mathrm{O_2}$ :

  $$
  \mathrm{C}_n\mathrm{H}_{2n+2} + \frac{3n + 1}{2}\,\mathrm{O_2} \longrightarrow n\,\mathrm{CO_2} + (n + 1)\,\mathrm{H_2O}
  $$

  Vérification avec le propane ($n = 3$) : $\dfrac{3 \times 3 + 1}{2} = 5$, comme au a.

  **À retenir.** On ajuste une combustion dans l’ordre C, H, puis O, en comptant l’oxygène du combustible s’il en contient ; un coefficient non entier se corrige en doublant tous les coefficients.
---
