---
titre: Bilan de puissance d’une pile
type: application
notion: Effet Joule et rendement
difficulte: Moyen
ordre: 11

enonce: |
  Une pile de force électromotrice $E = 9,0$ V et de résistance interne $r = 2,0\ \Omega$ alimente un conducteur ohmique de résistance $R = 16\ \Omega$.

  1. En écrivant la tension aux bornes du conducteur ohmique de deux façons, montrer que $I = \dfrac{E}{R + r}$. Calculer $I$.
  2. Calculer la tension $U$ aux bornes de la pile.
  3. Calculer la puissance convertie par la pile, la puissance dissipée à l’intérieur de la pile et la puissance fournie au conducteur ohmique. Vérifier le bilan.
  4. Calculer le rendement de la pile.
  5. On remplace le conducteur ohmique par un autre, de résistance $R' = 2,0\ \Omega$. Reprendre les calculs. Que remarque-t-on ?

indices:
  - |
    La tension aux bornes de la pile est aussi celle aux bornes du conducteur ohmique : $U = E - r\,I$ et $U = R\,I$.
  - |
    Puissance convertie : $E\,I$ ; dissipée dans la pile : $r\,I^2$ ; fournie : $U\,I$.

correction: |
  > **1. Démarche.** La pile et le conducteur ohmique ont la même tension à leurs bornes : on égale les deux expressions.

  $$
  R\,I = E - r\,I \quad \Longrightarrow \quad (R + r)\,I = E \quad \Longrightarrow \quad I = \frac{E}{R + r}
  $$

  $$
  I = \frac{9,0}{16 + 2,0} = 0,50\ \text{A}
  $$

  > **2. Démarche.** $U = R\,I$ (ou $U = E - r\,I$).

  $U = 16 \times 0,50 = 8,0$ V ; on vérifie : $9,0 - 2,0 \times 0,50 = 8,0$ V.

  > **3. Démarche.** On calcule chaque terme du bilan $U\,I = E\,I - r\,I^2$.

  - puissance convertie : $E\,I = 9,0 \times 0,50 = 4,5$ W ;
  - puissance dissipée dans la pile : $r\,I^2 = 2,0 \times 0,50^2 = 0,50$ W ;
  - puissance fournie : $U\,I = 8,0 \times 0,50 = 4,0$ W.

  On a bien $4,5 - 0,50 = 4,0$ W.

  > **4. Démarche.** $\eta = \dfrac{\mathcal{P}_\text{fournie}}{\mathcal{P}_\text{convertie}}$.

  $$
  \eta = \frac{4,0}{4,5} \approx 0,89, \quad \text{soit } 89\ \%
  $$

  > **5. Démarche.** On refait les mêmes calculs avec $R' = 2,0\ \Omega$.

  $I = \dfrac{9,0}{2,0 + 2,0} = 2,25$ A et $U = 2,0 \times 2,25 = 4,5$ V.

  - puissance convertie : $9,0 \times 2,25 \approx 20,3$ W ;
  - puissance dissipée dans la pile : $2,0 \times 2,25^2 \approx 10,1$ W ;
  - puissance fournie : $4,5 \times 2,25 \approx 10,1$ W ;
  - rendement : $\eta = \dfrac{10,1}{20,3} \approx 0,50$.

  La pile fournit plus de puissance qu’avant, mais elle en dissipe autant en elle-même : son rendement tombe à $50$ %, elle chauffe et s’use vite. Une pile a un bon rendement quand elle débite un courant faible.

  **À retenir.** Le bilan d’une source réelle s’écrit $U\,I = E\,I - r\,I^2$ et son rendement vaut $\dfrac{U}{E}$. Plus l’intensité débitée est grande, plus la part dissipée par effet Joule dans la source est importante.
---
