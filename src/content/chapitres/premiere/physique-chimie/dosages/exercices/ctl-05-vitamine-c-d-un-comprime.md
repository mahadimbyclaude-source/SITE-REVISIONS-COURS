---
titre: La vitamine C d’un comprimé
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - dosages
  - oxydo-reduction
  - quantite-de-matiere
ordre: 5

enonce: |
  Un comprimé de « Vitamine C 500 » contient, d’après la boîte, $500$ mg d’acide ascorbique $\mathrm{C_6H_8O_6}$. On le dissout dans de l’eau et on complète à $200,0$ mL dans une fiole jaugée. On titre $V_\mathrm{A} = 10,0$ mL de cette solution par une solution de diiode de concentration $C_\mathrm{B} = 1,00 \times 10^{-2}$ mol·L⁻¹, en présence de quelques gouttes d’empois d’amidon. Une coloration bleue persistante apparaît pour $V_\mathrm{E} = 14,1$ mL.

  Données : couples $\couple{C_6H_6O_6}{C_6H_8O_6}$ et $\couple{I_2}{I^-}$ ; $M(\mathrm{C_6H_8O_6}) = 176$ g·mol⁻¹ ; l’empois d’amidon colore le diiode en bleu foncé ; toutes les autres espèces sont incolores.

  **Partie A. La réaction support**

  1. Écrire les demi-équations, puis l’équation de la réaction support. Quel réactif est oxydé ?
  2. Quel est le réactif titrant ? le réactif titré ?

  **Partie B. Le repérage de l’équivalence**

  3. Avant l’équivalence, la solution reste incolore. Expliquer.
  4. Pourquoi une coloration bleue apparaît-elle à l’équivalence ? Qu’indique-t-elle sur le réactif limitant ?
  5. Ici, la couleur apparaît à l’équivalence au lieu de disparaître comme dans le titrage du diiode par le thiosulfate. Pourquoi ?

  **Partie C. Le résultat**

  6. Calculer la quantité d’acide ascorbique dans les $10,0$ mL titrés.
  7. En déduire la masse d’acide ascorbique dans le comprimé et l’écart relatif avec l’indication de la boîte.
  8. Le comprimé est laissé à l’air plusieurs semaines, puis titré à nouveau : on trouve un volume équivalent plus petit. Proposer une explication.

indices:
  - |
    $\mathrm{C_6H_6O_6} + 2\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{C_6H_8O_6}$ et $\mathrm{I_2} + 2\,\mathrm{e^-} = 2\,\mathrm{I^-}$ : les coefficients de l’équation valent tous $1$ pour les réactifs.
  - |
    Seuls $10,0$ mL sur $200,0$ mL sont titrés : il faut multiplier par $20$ pour obtenir la quantité dans le comprimé.

correction: |
  > **1. Démarche.** Le diiode est réduit, l’acide ascorbique est oxydé ; chaque couple échange $2$ électrons.

  $$
  \begin{aligned}
  \mathrm{I_2} + 2\,\mathrm{e^-} &\to 2\,\mathrm{I^-} \\
  \mathrm{C_6H_8O_6} &\to \mathrm{C_6H_6O_6} + 2\,\mathrm{H^+} + 2\,\mathrm{e^-}
  \end{aligned}
  $$

  $$
  \mathrm{C_6H_8O_6} + \mathrm{I_2} \to \mathrm{C_6H_6O_6} + 2\,\mathrm{I^-} + 2\,\mathrm{H^+}
  $$

  L’acide ascorbique est oxydé : c’est le réducteur.

  > **2. Démarche.** Le titrant est celui dont on connaît la concentration, placé dans la burette.

  Le titrant est le diiode ; le titré est l’acide ascorbique.

  > **3. Démarche.** On se demande ce que devient le diiode versé avant l’équivalence.

  Avant l’équivalence, le diiode versé est entièrement consommé par l’acide ascorbique, en excès : il n’en reste pas pour colorer l’empois d’amidon. Les autres espèces sont incolores.

  > **4. Démarche.** On se demande ce qui se passe quand il n’y a plus d’acide ascorbique.

  À l’équivalence, l’acide ascorbique est épuisé : la goutte suivante de diiode n’est plus consommée et colore l’empois en bleu. Le réactif limitant a changé : c’est maintenant le titré.

  > **5. Démarche.** On regarde quelle espèce colorée est titrante, et laquelle est titrée.

  Ici, l’espèce colorée (le diiode) est le **titrant** : elle s’accumule après l’équivalence, et la couleur apparaît. Quand on titre le diiode par le thiosulfate, l’espèce colorée est le **titré** : elle disparaît à l’équivalence.

  > **6. Démarche.** Coefficients $1$ et $1$ : $n_\mathrm{i}(\mathrm{C_6H_8O_6}) = n_\mathrm{E}(\mathrm{I_2}) = C_\mathrm{B} \times V_\mathrm{E}$.

  $$
  n_\mathrm{titré} = 1,00 \times 10^{-2} \times 14,1 \times 10^{-3} = 1,41 \times 10^{-4}\ \text{mol}.
  $$

  > **7. Démarche.** On multiplie par $\dfrac{200,0}{10,0} = 20$, puis par la masse molaire.

  $$
  n_\text{comprimé} = 20 \times 1,41 \times 10^{-4} = 2,82 \times 10^{-3}\ \text{mol}
  \qquad
  m = 2,82 \times 10^{-3} \times 176 \approx 0,496\ \text{g} = 496\ \text{mg}.
  $$

  $$
  \text{écart relatif} = \frac{500 - 496}{500} \approx 0,8\ \%.
  $$

  Le résultat est en accord avec l’indication de la boîte.

  > **8. Démarche.** On se rappelle que l’acide ascorbique est un réducteur, et que l’air contient un oxydant.

  L’acide ascorbique, réducteur, a été partiellement oxydé par le dioxygène de l’air. Il en reste moins dans le comprimé : il faut moins de diiode pour atteindre l’équivalence. C’est pour cela qu’on conserve la vitamine C à l’abri de l’air.

  **À retenir.** Selon que l’espèce colorée est le titrant ou le titré, la couleur apparaît ou disparaît à l’équivalence ; dans les deux cas, ce changement traduit un changement de réactif limitant.
---
