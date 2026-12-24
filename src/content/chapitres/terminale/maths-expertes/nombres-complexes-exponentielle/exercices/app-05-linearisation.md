---
titre: Linéariser pour trouver une primitive
type: application
notion: Formules de Moivre et d’Euler
difficulte: Moyen
ordre: 5

enonce: |
  1. À l’aide des formules d’Euler, montrer que pour tout réel $x$ :

     $$
     \cos^2 x = \frac{1 + \cos(2x)}{2}
     \qquad\text{et}\qquad
     \sin^2 x = \frac{1 - \cos(2x)}{2}.
     $$

  2. Linéariser $\cos^3 x$.
  3. En déduire une primitive sur $\R$ de la fonction $f : x \mapsto \cos^3 x$.

indices:
  - |
    Remplace $\cos x$ par $\dfrac{\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}}{2}$ et $\sin x$ par $\dfrac{\mathrm{e}^{\mathrm{i}x} - \mathrm{e}^{-\mathrm{i}x}}{2\mathrm{i}}$, développe, puis regroupe $\mathrm{e}^{\mathrm{i}kx} + \mathrm{e}^{-\mathrm{i}kx} = 2\cos(kx)$.
  - |
    Une primitive de $\cos(kx)$ est $\dfrac{\sin(kx)}{k}$ pour $k \neq 0$.

correction: |
  > **1. Démarche.** On élève les formules d’Euler au carré, on développe avec les identités remarquables, puis on regroupe les exponentielles conjuguées.

  **Formule du cosinus.** On utilise $\cos x = \dfrac{\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}}{2}$ et $\mathrm{e}^{\mathrm{i}x} \times \mathrm{e}^{-\mathrm{i}x} = 1$ :

  $$
  \begin{aligned}
  \cos^2 x &= \frac{\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^2}{4} \\
  &= \frac{\mathrm{e}^{2\mathrm{i}x} + 2 + \mathrm{e}^{-2\mathrm{i}x}}{4} \\
  &= \frac{2\cos(2x) + 2}{4} \\
  &= \frac{1 + \cos(2x)}{2}.
  \end{aligned}
  $$

  **Formule du sinus.** On utilise $\sin x = \dfrac{\mathrm{e}^{\mathrm{i}x} - \mathrm{e}^{-\mathrm{i}x}}{2\mathrm{i}}$ et $(2\mathrm{i})^2 = -4$ :

  $$
  \begin{aligned}
  \sin^2 x &= \frac{\left(\mathrm{e}^{\mathrm{i}x} - \mathrm{e}^{-\mathrm{i}x}\right)^2}{-4} \\
  &= \frac{\mathrm{e}^{2\mathrm{i}x} - 2 + \mathrm{e}^{-2\mathrm{i}x}}{-4} \\
  &= \frac{2\cos(2x) - 2}{-4} \\
  &= \frac{1 - \cos(2x)}{2}.
  \end{aligned}
  $$

  > **2. Démarche.** Même méthode avec la formule du binôme pour le cube : coefficients $1$, $3$, $3$, $1$.

  **Étape 1 : formule du binôme.**

  $$
  \begin{aligned}
  \cos^3 x &= \frac{\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^3}{8} \\
  &= \frac{\mathrm{e}^{3\mathrm{i}x} + 3\mathrm{e}^{\mathrm{i}x} + 3\mathrm{e}^{-\mathrm{i}x} + \mathrm{e}^{-3\mathrm{i}x}}{8}.
  \end{aligned}
  $$

  **Étape 2 : regroupement des exponentielles conjuguées.** $\mathrm{e}^{3\mathrm{i}x} + \mathrm{e}^{-3\mathrm{i}x} = 2\cos(3x)$ et $\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x} = 2\cos x$ :

  $$
  \cos^3 x = \frac{2\cos(3x) + 6\cos x}{8}.
  $$

  **Conclusion.** $\cos^3 x = \dfrac{1}{4}\cos(3x) + \dfrac{3}{4}\cos x$.

  > **3. Démarche.** Sous forme linéarisée, $f$ est une somme de fonctions $\cos(kx)$, dont on connaît des primitives.

  **Étape 1 : primitives connues.** Une primitive de $x \mapsto \cos(3x)$ est $x \mapsto \dfrac{\sin(3x)}{3}$, et une primitive de $\cos$ est $\sin$.

  **Étape 2 : primitive de $f$.**

  $$
  \begin{aligned}
  F(x) &= \frac{1}{4} \times \frac{\sin(3x)}{3} + \frac{3}{4}\sin x \\
  &= \frac{1}{12}\sin(3x) + \frac{3}{4}\sin x.
  \end{aligned}
  $$

  **Conclusion.** $F$ est une primitive de $f$ sur $\R$.

  *Vérification :* $F'(x) = \dfrac{3}{12}\cos(3x) + \dfrac{3}{4}\cos x = \dfrac{1}{4}\cos(3x) + \dfrac{3}{4}\cos x = \cos^3 x$.

  **À retenir.** On ne sait pas trouver directement une primitive de $\cos^n x$, mais on sait le faire pour $\cos(kx)$ : la linéarisation par les formules d’Euler transforme le premier problème en le second.
---
