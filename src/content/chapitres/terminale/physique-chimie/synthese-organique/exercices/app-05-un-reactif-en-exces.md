---
titre: Un réactif en excès
type: application
notion: Optimisation
difficulte: Moyen
ordre: 5

enonce: |
  L’estérification de l’acide éthanoïque par l’éthanol, $\mathrm{CH_3COOH + C_2H_5OH \rightleftarrows CH_3COOC_2H_5 + H_2O}$, a une constante d’équilibre $K = 4,0$.

  1. On mélange $1,0$ mol d’acide et $1,0$ mol d’alcool. Montrer que l’avancement final vérifie $\dfrac{x^2}{(1 - x)^2} = 4$, et calculer le rendement.
  2. On mélange $1,0$ mol d’acide et $2,0$ mol d’alcool. Montrer que $3x^2 - 12x + 8 = 0$, et calculer le rendement.
  3. Expliquer le résultat à l’aide du quotient de réaction.
  4. Proposer une autre méthode pour augmenter le rendement.

indices:
  - |
    $K = \dfrac{x \cdot x}{(n_1 - x)(n_2 - x)}$ (le volume se simplifie).
  - |
    Ajouter de l’alcool diminue $Q_r$.

correction: |
  > **1. Démarche.** $\dfrac{x^2}{(1 - x)^2} = 4$, donc $\dfrac{x}{1 - x} = 2$.

  $x = \dfrac{2}{3}$ mol : rendement $67$ %.

  > **2. Démarche.** $x^2 = 4\,(1 - x)(2 - x) = 4\,(2 - 3x + x^2)$.

  $3x^2 - 12x + 8 = 0$, dont la racine inférieure à $1$ est $x = \dfrac{12 - \sqrt{48}}{6} \approx 0,845$ mol : rendement $85$ % (calculé par rapport à l’acide, limitant).

  > **3. Démarche.** $Q_r$ à l’état d’équilibre précédent, après ajout d’alcool.

  Ajouter de l’alcool augmente le dénominateur : $Q_r$ devient inférieur à $K$, et le système évolue encore dans le sens direct.

  > **4. Démarche.** Agir sur un produit.

  Éliminer l’eau ou l’ester au fur et à mesure (distillation, appareil de Dean-Stark) : $Q_r$ reste inférieur à $K$ et la transformation devient quasi totale.

  **À retenir.** Pour augmenter le rendement d’une transformation limitée, on met un réactif en excès ou on élimine un produit.
---
