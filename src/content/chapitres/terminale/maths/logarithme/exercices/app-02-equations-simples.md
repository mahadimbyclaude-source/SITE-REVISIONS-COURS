---
titre: Résoudre des équations avec exp et ln
type: application
notion: Équations et inéquations
difficulte: Facile
ordre: 2

enonce: |
  Résoudre dans $\R$ les équations suivantes.

  1. $\mathrm{e}^x = 7$
  2. $\mathrm{e}^{3x - 2} = 5$
  3. $\ln x = -1$
  4. $\ln(2x + 1) = 3$
  5. $4\,\mathrm{e}^{-x} = 1$
  6. $\mathrm{e}^{2x} - 5\,\mathrm{e}^x + 6 = 0$

indices:
  - |
    $\mathrm{e}^A = b$ (avec $b > 0$) équivaut à $A = \ln b$, et $\ln A = c$ équivaut à $A = \mathrm{e}^c$. Pour un logarithme, vérifie que ce qui est dedans est strictement positif.
  - |
    Pour la dernière équation, remarque que $\mathrm{e}^{2x} = \left(\mathrm{e}^x\right)^2$ et pose $X = \mathrm{e}^x$ : tu obtiens une équation du second degré.

correction: |
  > **Questions 1 à 3. Démarche.** Pour « sortir » $x$ d’une exponentielle, on applique $\ln$ ; pour le sortir d’un logarithme, on applique l’exponentielle. C’est possible parce que $\mathrm{e}^A = b \iff A = \ln b$ pour $b > 0$.

  **1.** $\mathrm{e}^x = 7 \iff x = \ln 7$. Solution : $\ln 7$.

  **2.** $\mathrm{e}^{3x - 2} = 5 \iff 3x - 2 = \ln 5 \iff x = \dfrac{2 + \ln 5}{3}$.

  **3.** L’équation a un sens pour $x > 0$, et $\ln x = -1 \iff x = \mathrm{e}^{-1}$. Comme $\mathrm{e}^{-1} > 0$, la solution est $\mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}}$.

  > **4. Démarche.** Avant de résoudre, on cherche où l’équation a un sens : ce qui est dans le logarithme doit être strictement positif. On vérifie à la fin que la solution trouvée convient.

  L’équation a un sens si $2x + 1 > 0$, soit $x > -\dfrac{1}{2}$. Alors :

  $$
  \ln(2x + 1) = 3 \iff 2x + 1 = \mathrm{e}^3 \iff x = \frac{\mathrm{e}^3 - 1}{2}.
  $$

  Ce nombre est bien supérieur à $-\dfrac{1}{2}$ (il vaut environ $9,54$). Solution : $\dfrac{\mathrm{e}^3 - 1}{2}$.

  > **5. Démarche.** On isole d’abord l’exponentielle, puis on applique $\ln$.

  $4\,\mathrm{e}^{-x} = 1 \iff \mathrm{e}^{-x} = \dfrac{1}{4} \iff -x = \ln\left(\dfrac{1}{4}\right) = -\ln 4 \iff x = \ln 4$.

  > **6. Démarche.** L’équation contient $\mathrm{e}^{2x} = \left(\mathrm{e}^x\right)^2$ et $\mathrm{e}^x$ : c’est un trinôme « déguisé ». On pose $X = \mathrm{e}^x$, on résout l’équation du second degré en $X$, puis on revient à $x$ en se rappelant que $X = \mathrm{e}^x$ doit être strictement positif.

  Avec $X = \mathrm{e}^x$, l’équation devient $X^2 - 5X + 6 = 0$. Le discriminant vaut $\Delta = 25 - 24 = 1$, d’où $X = \dfrac{5 - 1}{2} = 2$ ou $X = \dfrac{5 + 1}{2} = 3$.

  Les deux valeurs sont strictement positives : $\mathrm{e}^x = 2 \iff x = \ln 2$ et $\mathrm{e}^x = 3 \iff x = \ln 3$. Solutions : $\ln 2$ et $\ln 3$.

  **À retenir.** $\ln$ et $\exp$ se « défont » l’une l’autre : on applique l’une pour faire disparaître l’autre. Avec un logarithme, on commence toujours par l’ensemble où l’équation a un sens. Une équation en $\mathrm{e}^{2x}$ et $\mathrm{e}^x$ se ramène au second degré en posant $X = \mathrm{e}^x > 0$.
---
