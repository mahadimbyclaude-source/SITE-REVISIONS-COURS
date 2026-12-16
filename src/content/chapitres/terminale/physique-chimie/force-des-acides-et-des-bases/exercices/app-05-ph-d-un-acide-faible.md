---
titre: Calculer le pH d’un acide faible
type: application
notion: Constante d’acidité
difficulte: Moyen
ordre: 5

enonce: |
  On veut calculer le pH d’une solution d’acide méthanoïque $\mathrm{HCOOH}$ à $c = 1,0 \times 10^{-2}$ mol·L⁻¹ ($\mathrm{p}K_A = 3,75$). On néglige les ions apportés par l’eau.

  1. Écrire l’équation de la réaction de l’acide avec l’eau et le tableau d’avancement en concentrations ; on note $x = [\mathrm{H_3O^+}]_\text{éq}$.
  2. Montrer que $x^2 + K_A\,x - K_A\,c = 0$.
  3. Résoudre et calculer le pH.
  4. Un élève fait l’approximation $c - x \approx c$. Quel pH obtient-il ? L’approximation est-elle justifiée ?

indices:
  - |
    $K_A = \dfrac{x \cdot x}{c - x}$.
  - |
    Avec l’approximation, $x = \sqrt{K_A\,c}$.

correction: |
  > **1. Démarche.** $\mathrm{HCOOH + H_2O \rightleftarrows HCOO^- + H_3O^+}$.

  À l’équilibre : $[\mathrm{HCOOH}] = c - x$, $[\mathrm{HCOO^-}] = [\mathrm{H_3O^+}] = x$.

  > **2. Démarche.** $K_A = \dfrac{x^2}{c - x}$.

  $x^2 = K_A\,(c - x)$, soit $x^2 + K_A\,x - K_A\,c = 0$.

  > **3. Démarche.** $K_A = 10^{-3,75} \approx 1,78 \times 10^{-4}$ ; racine positive.

  $x = \dfrac{-K_A + \sqrt{K_A^2 + 4\,K_A\,c}}{2} \approx 1,25 \times 10^{-3}$ mol·L⁻¹, donc $\mathrm{pH} \approx 2,90$.

  > **4. Démarche.** $x \approx \sqrt{1,78 \times 10^{-4} \times 10^{-2}}$.

  $x \approx 1,33 \times 10^{-3}$ et $\mathrm{pH} \approx 2,88$ : l’écart est faible ($0,02$), mais $x$ représente $12$ % de $c$ : l’approximation est limite. Elle est bonne si l’acide est peu dissocié ($x < 5$ % de $c$ environ).

  **À retenir.** Le pH d’un acide faible se calcule à partir de $K_A$ par une équation du second degré ; il est plus élevé que celui d’un acide fort de même concentration.
---
