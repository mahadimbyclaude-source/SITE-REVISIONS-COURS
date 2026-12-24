---
titre: Probabilités à partir d’un tableau
type: application
notion: Probabilités conditionnelles (tableau)
difficulte: Facile
ordre: 1

enonce: |
  Dans un lycée de $400$ élèves, on a relevé le sexe et le régime (demi-pensionnaire ou externe) :

  | | Demi-pensionnaire | Externe | Total |
  | --- | --- | --- | --- |
  | Filles | $150$ | $90$ | $240$ |
  | Garçons | $70$ | $90$ | $160$ |
  | Total | $220$ | $180$ | $400$ |

  On choisit un élève au hasard. On note $F$ « c’est une fille » et $D$ « il est demi-pensionnaire ».

  1. Calculer $P(F)$, $P(D)$ et $P(F \cap D)$.
  2. Calculer $P_F(D)$ puis $P_D(F)$. Interpréter chaque résultat par une phrase.

indices:
  - |
    Piste générale : $P(F \cap D)$ se lit sur la case « filles demi-pensionnaires ».
  - |
    Plus précis : $P_F(D) = \dfrac{P(F \cap D)}{P(F)}$ revient à diviser les effectifs : parmi les filles, combien sont demi-pensionnaires.

correction: |
  > **1. Démarche.** L’élève est choisi au hasard : chaque élève a la même chance d’être choisi. La probabilité d’un événement est donc $\dfrac{\text{nombre d’élèves concernés}}{\text{nombre total d’élèves}}$. On lit les effectifs dans le tableau.

  - Il y a $240$ filles sur $400$ élèves (total de la ligne « Filles ») :

  $$
  P(F) = \frac{240}{400} = \frac{3}{5} = 0{,}6.
  $$

  - Il y a $220$ demi-pensionnaires sur $400$ élèves (total de la colonne) :

  $$
  P(D) = \frac{220}{400} = \frac{11}{20} = 0{,}55.
  $$

  - $F \cap D$ signifie « fille **et** demi-pensionnaire » : c’est la case à l’intersection, $150$.

  $$
  P(F \cap D) = \frac{150}{400} = \frac{3}{8} = 0{,}375.
  $$

  > **2. Démarche.** $P_F(D)$ se lit « probabilité de $D$ **sachant** $F$ » : on se limite aux filles. On utilise la définition $P_F(D) = \dfrac{P(F \cap D)}{P(F)}$. Pour $P_D(F)$, on se limite aux demi-pensionnaires.

  **Étape 1 : $P_F(D)$.**

  $$
  \begin{aligned}
  P_F(D) &= \frac{P(F \cap D)}{P(F)} \\
  &= \frac{\frac{150}{400}}{\frac{240}{400}} \\
  &= \frac{150}{240} \\
  &= \frac{5}{8}.
  \end{aligned}
  $$

  *Interprétation :* parmi les **filles**, $\dfrac{5}{8}$ sont demi-pensionnaires, soit $62{,}5\ \%$.

  **Étape 2 : $P_D(F)$.**

  $$
  \begin{aligned}
  P_D(F) &= \frac{P(F \cap D)}{P(D)} \\
  &= \frac{\frac{150}{400}}{\frac{220}{400}} \\
  &= \frac{150}{220} \\
  &= \frac{15}{22}.
  \end{aligned}
  $$

  *Interprétation :* parmi les **demi-pensionnaires**, $\dfrac{15}{22}$ sont des filles, soit environ $68\ \%$.

  **À retenir.** $P_F(D)$ et $P_D(F)$ ont le même numérateur, mais pas le même dénominateur : ce sont deux probabilités différentes. Le mot « parmi » de l’énoncé indique toujours l’événement qui est en indice.
---
