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

  $$
  \cos^2 x = \frac{\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^2}{4} = \frac{\mathrm{e}^{2\mathrm{i}x} + 2 + \mathrm{e}^{-2\mathrm{i}x}}{4} = \frac{2\cos(2x) + 2}{4} = \frac{1 + \cos(2x)}{2}.
  $$

  Pour le sinus, $(2\mathrm{i})^2 = -4$ :

  $$
  \sin^2 x = \frac{\left(\mathrm{e}^{\mathrm{i}x} - \mathrm{e}^{-\mathrm{i}x}\right)^2}{-4} = \frac{\mathrm{e}^{2\mathrm{i}x} - 2 + \mathrm{e}^{-2\mathrm{i}x}}{-4} = \frac{2\cos(2x) - 2}{-4} = \frac{1 - \cos(2x)}{2}.
  $$

  > **2. Démarche.** Même méthode avec la formule du binôme pour le cube : coefficients $1$, $3$, $3$, $1$.

  $$
  \cos^3 x = \frac{\left(\mathrm{e}^{\mathrm{i}x} + \mathrm{e}^{-\mathrm{i}x}\right)^3}{8} = \frac{\mathrm{e}^{3\mathrm{i}x} + 3\mathrm{e}^{\mathrm{i}x} + 3\mathrm{e}^{-\mathrm{i}x} + \mathrm{e}^{-3\mathrm{i}x}}{8} = \frac{2\cos(3x) + 6\cos x}{8}.
  $$

  Donc $\cos^3 x = \dfrac{1}{4}\cos(3x) + \dfrac{3}{4}\cos x$.

  > **3. Démarche.** Sous forme linéarisée, $f$ est une somme de fonctions $\cos(kx)$, dont on connaît des primitives.

  Une primitive de $\cos(3x)$ est $\dfrac{\sin(3x)}{3}$ et une primitive de $\cos x$ est $\sin x$. Une primitive de $f$ sur $\R$ est donc

  $$
  F(x) = \frac{1}{12}\sin(3x) + \frac{3}{4}\sin x.
  $$

  Vérification : $F'(x) = \dfrac{3}{12}\cos(3x) + \dfrac{3}{4}\cos x = \dfrac{1}{4}\cos(3x) + \dfrac{3}{4}\cos x = \cos^3 x$.

  Conclusion : $\cos^3 x = \dfrac{\cos(3x) + 3\cos x}{4}$, et $F(x) = \dfrac{1}{12}\sin(3x) + \dfrac{3}{4}\sin x$ est une primitive de $\cos^3$ sur $\R$.

  **À retenir.** On ne sait pas trouver directement une primitive de $\cos^n x$, mais on sait le faire pour $\cos(kx)$ : la linéarisation par les formules d’Euler transforme le premier problème en le second.
---
