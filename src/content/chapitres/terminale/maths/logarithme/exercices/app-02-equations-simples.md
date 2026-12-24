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

  **1.** $7 > 0$, donc on peut appliquer $\ln$ aux deux membres :

  $$
  \mathrm{e}^x = 7 \iff x = \ln 7.
  $$

  **Conclusion.** L’unique solution est $\ln 7$.

  **2.** On applique $\ln$, puis on isole $x$ :

  $$
  \begin{aligned}
  \mathrm{e}^{3x - 2} = 5 &\iff 3x - 2 = \ln 5 \\
  &\iff 3x = 2 + \ln 5 \\
  &\iff x = \frac{2 + \ln 5}{3}.
  \end{aligned}
  $$

  **Conclusion.** L’unique solution est $\dfrac{2 + \ln 5}{3}$.

  **3.** L’équation a un sens pour $x > 0$. On applique l’exponentielle :

  $$
  \ln x = -1 \iff x = \mathrm{e}^{-1}.
  $$

  **Conclusion.** $\mathrm{e}^{-1} > 0$, donc l’unique solution est $\mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}}$.

  > **4. Démarche.** Avant de résoudre, on cherche où l’équation a un sens : ce qui est dans le logarithme doit être strictement positif. On vérifie à la fin que la solution trouvée convient.

  **Étape 1 : ensemble de définition.** L’équation a un sens si $2x + 1 > 0$, soit $x > -\dfrac{1}{2}$.

  **Étape 2 : résolution.** Pour $x > -\dfrac{1}{2}$ :

  $$
  \begin{aligned}
  \ln(2x + 1) = 3 &\iff 2x + 1 = \mathrm{e}^3 \\
  &\iff 2x = \mathrm{e}^3 - 1 \\
  &\iff x = \frac{\mathrm{e}^3 - 1}{2}.
  \end{aligned}
  $$

  **Étape 3 : vérification.** Ce nombre vaut environ $9{,}54$ : il est bien supérieur à $-\dfrac{1}{2}$.

  **Conclusion.** L’unique solution est $\dfrac{\mathrm{e}^3 - 1}{2}$.

  > **5. Démarche.** On isole d’abord l’exponentielle, puis on applique $\ln$.

  $$
  \begin{aligned}
  4\,\mathrm{e}^{-x} = 1 &\iff \mathrm{e}^{-x} = \frac{1}{4} \\
  &\iff -x = \ln\left(\frac{1}{4}\right) \\
  &\iff -x = -\ln 4 \\
  &\iff x = \ln 4.
  \end{aligned}
  $$

  **Conclusion.** L’unique solution est $\ln 4$.

  > **6. Démarche.** L’équation contient $\mathrm{e}^{2x} = \left(\mathrm{e}^x\right)^2$ et $\mathrm{e}^x$ : c’est un trinôme « déguisé ». On pose $X = \mathrm{e}^x$, on résout l’équation du second degré en $X$, puis on revient à $x$ en se rappelant que $X = \mathrm{e}^x$ doit être strictement positif.

  **Étape 1 : changement d’inconnue.** On pose $X = \mathrm{e}^x$, avec $X > 0$. Comme $\mathrm{e}^{2x} = X^2$, l’équation devient $X^2 - 5X + 6 = 0$.

  **Étape 2 : résolution en $X$.** $\Delta = (-5)^2 - 4 \times 1 \times 6 = 1$, donc :

  $$
  \begin{aligned}
  X_1 &= \frac{5 - 1}{2} = 2 \\
  X_2 &= \frac{5 + 1}{2} = 3
  \end{aligned}
  $$

  **Étape 3 : retour à $x$.** Les deux valeurs sont strictement positives, donc elles conviennent :

  $$
  \begin{aligned}
  \mathrm{e}^x = 2 &\iff x = \ln 2 \\
  \mathrm{e}^x = 3 &\iff x = \ln 3
  \end{aligned}
  $$

  **Conclusion.** Les solutions sont $\ln 2$ et $\ln 3$.

  **À retenir.** $\ln$ et $\exp$ se « défont » l’une l’autre : on applique l’une pour faire disparaître l’autre. Avec un logarithme, on commence toujours par l’ensemble où l’équation a un sens. Une équation en $\mathrm{e}^{2x}$ et $\mathrm{e}^x$ se ramène au second degré en posant $X = \mathrm{e}^x > 0$.
---
