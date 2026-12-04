---
titre: Une extraction ou deux ?
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - cohesion-et-solubilite
  - quantite-de-matiere
ordre: 3

enonce: |
  On veut extraire le diiode contenu dans $V_\mathrm{eau} = 100$ mL d’eau iodée, qui contient une quantité $n_0 = 1,0 \times 10^{-3}$ mol de diiode. On dispose de $20$ mL de cyclohexane.

  Données : densité du cyclohexane : $0,78$ ; le cyclohexane et l’eau ne sont pas miscibles ; après agitation et décantation, la concentration du diiode dans le cyclohexane est $90$ fois plus grande que dans l’eau : $C_\mathrm{org} = 90 \times C_\mathrm{eau}$.

  **Partie A. Le choix du solvant**

  1. Le diiode est une molécule apolaire. Pourquoi est-il beaucoup plus soluble dans le cyclohexane que dans l’eau ?
  2. Pourquoi l’éthanol, qui dissout très bien le diiode, ne conviendrait-il pas ?
  3. Après décantation, quelle phase est au-dessus ? Quelle est sa couleur ?

  **Partie B. Une seule extraction avec 20 mL**

  On note $n_\mathrm{eau}$ et $n_\mathrm{org}$ les quantités de diiode dans chaque phase après l’extraction.

  4. Montrer que $n_\mathrm{org} = 90 \times \dfrac{V_\mathrm{org}}{V_\mathrm{eau}} \times n_\mathrm{eau}$, puis que $n_\mathrm{org} = 18\,n_\mathrm{eau}$ pour $V_\mathrm{org} = 20$ mL.
  5. Sachant que $n_\mathrm{eau} + n_\mathrm{org} = n_0$, calculer $n_\mathrm{eau}$ et le pourcentage de diiode extrait.

  **Partie C. Deux extractions avec 10 mL**

  6. On réalise une première extraction avec $10$ mL de cyclohexane seulement. Montrer que $n_\mathrm{org} = 9\,n_\mathrm{eau}$ et calculer la quantité de diiode restant dans l’eau.
  7. On traite la phase aqueuse récupérée avec les $10$ mL de cyclohexane restants. Quelle quantité de diiode reste dans l’eau ? Quel pourcentage a été extrait au total ?
  8. Conclure : avec un même volume total de solvant, vaut-il mieux une extraction ou deux ?

indices:
  - |
    $C_\mathrm{org} = \dfrac{n_\mathrm{org}}{V_\mathrm{org}}$ et $C_\mathrm{eau} = \dfrac{n_\mathrm{eau}}{V_\mathrm{eau}}$ ; remplace dans $C_\mathrm{org} = 90\,C_\mathrm{eau}$.
  - |
    Avec $n_\mathrm{org} = k\,n_\mathrm{eau}$ et $n_\mathrm{eau} + n_\mathrm{org} = n_0$, on obtient $n_\mathrm{eau} = \dfrac{n_0}{1 + k}$.

correction: |
  > **1. Démarche.** « Qui se ressemble s’assemble ».

  Le diiode et le cyclohexane sont apolaires : leurs molécules interagissent bien par interactions de Van der Waals. L’eau, polaire et liée par des liaisons hydrogène, interagit beaucoup mieux avec elle-même qu’avec le diiode.

  > **2. Démarche.** On vérifie le critère de non-miscibilité.

  L’éthanol est miscible avec l’eau : il ne formerait pas deux phases séparables.

  > **3. Démarche.** On compare les densités.

  Le cyclohexane ($0,78$), moins dense que l’eau, forme la phase supérieure ; elle est **violette** car elle contient le diiode.

  > **4. Démarche.** On écrit les concentrations en fonction des quantités et des volumes.

  $$
  \frac{n_\mathrm{org}}{V_\mathrm{org}} = 90 \times \frac{n_\mathrm{eau}}{V_\mathrm{eau}}
  \quad \Longrightarrow \quad
  n_\mathrm{org} = 90 \times \frac{V_\mathrm{org}}{V_\mathrm{eau}} \times n_\mathrm{eau}
  $$

  Avec $V_\mathrm{org} = 20$ mL et $V_\mathrm{eau} = 100$ mL : $n_\mathrm{org} = 90 \times \dfrac{20}{100} \times n_\mathrm{eau} = 18\,n_\mathrm{eau}$.

  > **5. Démarche.** On remplace $n_\mathrm{org}$ dans la conservation de la quantité de diiode.

  $$
  n_\mathrm{eau} + 18\,n_\mathrm{eau} = n_0
  \quad \Longrightarrow \quad
  n_\mathrm{eau} = \frac{n_0}{19} = \frac{1,0 \times 10^{-3}}{19} \approx 5,3 \times 10^{-5}\ \text{mol}.
  $$

  Diiode extrait : $\dfrac{18}{19} \approx 95$ %.

  > **6. Démarche.** Même raisonnement avec $V_\mathrm{org} = 10$ mL.

  $n_\mathrm{org} = 90 \times \dfrac{10}{100} \times n_\mathrm{eau} = 9\,n_\mathrm{eau}$, donc :

  $$
  n_\mathrm{eau,1} = \frac{n_0}{10} = 1,0 \times 10^{-4}\ \text{mol}.
  $$

  > **7. Démarche.** On recommence avec la quantité restante comme nouvelle quantité initiale (le volume d’eau ne change pas).

  $$
  n_\mathrm{eau,2} = \frac{n_\mathrm{eau,1}}{10} = 1,0 \times 10^{-5}\ \text{mol}.
  $$

  Il reste $\dfrac{1}{100}$ du diiode dans l’eau : $99$ % ont été extraits.

  > **8. Démarche.** On compare les deux pourcentages obtenus avec le même volume total de cyclohexane.

  Une extraction avec $20$ mL extrait $95$ % du diiode ; deux extractions avec $10$ mL en extraient $99$ %. Il reste cinq fois moins de diiode dans l’eau ($1,0 \times 10^{-5}$ mol contre $5,3 \times 10^{-5}$ mol). Avec un même volume total de solvant, **plusieurs extractions successives** sont plus efficaces.

  **À retenir.** Lors d’une extraction, l’espèce se partage entre les deux phases ; recommencer avec du solvant neuf récupère une part de ce qui reste. C’est pourquoi les protocoles prévoient souvent deux ou trois extractions.
---
