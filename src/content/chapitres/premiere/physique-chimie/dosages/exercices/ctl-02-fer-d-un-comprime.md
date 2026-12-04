---
titre: Le fer d’un comprimé contre l’anémie
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - dosages
  - oxydo-reduction
  - quantite-de-matiere
ordre: 2

enonce: |
  Un médicament contre l’anémie contient du sulfate de fer(II). La notice indique : « $105$ mg de fer par comprimé ». On dissout un comprimé dans de l’acide sulfurique dilué, et on complète à $100,0$ mL dans une fiole jaugée : on obtient la solution S. On titre $V_\mathrm{A} = 20,0$ mL de S par une solution de permanganate de potassium de concentration $C_\mathrm{B} = 5,00 \times 10^{-3}$ mol·L⁻¹. La teinte rose persiste à partir de $V_\mathrm{E} = 15,0$ mL.

  Données : couples $\couple{MnO_4^-}{Mn^{2+}}$ et $\couple{Fe^{3+}}{Fe^{2+}}$ ; $M(\mathrm{Fe}) = 55,8$ g·mol⁻¹. Seul l’ion permanganate est coloré.

  **Partie A. La réaction support**

  1. Écrire les deux demi-équations, puis l’équation de la réaction support du titrage.
  2. Pourquoi faut-il acidifier la solution S ?
  3. Faire un schéma légendé du montage.

  **Partie B. L’équivalence**

  4. Définir l’équivalence. Comment la repère-t-on ici ?
  5. Avant l’équivalence, quel est le réactif limitant ? Et après ?
  6. Établir la relation entre la quantité d’ions $\mathrm{Fe^{2+}}$ titrés et la quantité d’ions permanganate versés à l’équivalence.

  **Partie C. Le résultat**

  7. Calculer la quantité d’ions $\mathrm{Fe^{2+}}$ dans les $20,0$ mL titrés, puis dans le comprimé.
  8. En déduire la masse de fer dans un comprimé et comparer à l’indication de la notice (écart relatif).

indices:
  - |
    $\mathrm{MnO_4^-} + 8\,\mathrm{H^+} + 5\,\mathrm{e^-} = \mathrm{Mn^{2+}} + 4\,\mathrm{H_2O}$ et $\mathrm{Fe^{3+}} + \mathrm{e^-} = \mathrm{Fe^{2+}}$ : il faut cinq ions fer(II) pour un ion permanganate.
  - |
    Le comprimé est dissous dans $100,0$ mL, et l’on n’en titre que $20,0$ mL : la quantité dans le comprimé est $5$ fois plus grande que la quantité titrée.

correction: |
  > **1. Démarche.** On écrit la réduction du permanganate et l’oxydation des ions fer(II), on égalise les électrons ($5$) et on additionne.

  $$
  \begin{aligned}
  \mathrm{MnO_4^-} + 8\,\mathrm{H^+} + 5\,\mathrm{e^-} &\to \mathrm{Mn^{2+}} + 4\,\mathrm{H_2O} \\
  \mathrm{Fe^{2+}} &\to \mathrm{Fe^{3+}} + \mathrm{e^-} \qquad (\times 5)
  \end{aligned}
  $$

  $$
  \mathrm{MnO_4^-} + 5\,\mathrm{Fe^{2+}} + 8\,\mathrm{H^+} \to \mathrm{Mn^{2+}} + 5\,\mathrm{Fe^{3+}} + 4\,\mathrm{H_2O}
  $$

  > **2. Démarche.** On regarde quelles espèces sont consommées par la réaction.

  Les ions $\mathrm{H^+}$ sont des réactifs : il en faut $8$ par ion permanganate. Sans acide, la réaction ne pourrait pas avoir lieu (ou en donnerait une autre).

  > **3. Démarche.** On représente la verrerie et on indique les contenus.

  Burette graduée fixée à une potence, contenant la solution de permanganate ($C_\mathrm{B}$ connue) ; en dessous, un erlenmeyer contenant $20,0$ mL de solution S, prélevés à la pipette jaugée, et un barreau aimanté ; l’erlenmeyer est posé sur un agitateur magnétique.

  > **4. Démarche.** On utilise la définition, puis la couleur des espèces.

  À l’équivalence, les réactifs titré et titrant ont été introduits dans les proportions stœchiométriques. On la repère par la **persistance de la teinte rose** : la première goutte de permanganate qui n’est plus consommée colore la solution.

  > **5. Démarche.** On se rappelle qu’il y a changement de réactif limitant à l’équivalence.

  Avant l’équivalence, le permanganate (titrant) est limitant : il est consommé dès qu’il est versé. Après, les ions $\mathrm{Fe^{2+}}$ (titré) sont épuisés : c’est eux qui sont limitants.

  > **6. Démarche.** À l’équivalence, le mélange est stœchiométrique : $\dfrac{n_\mathrm{i}}{a}$ est le même pour les deux réactifs.

  $$
  \frac{n_\mathrm{i}(\mathrm{Fe^{2+}})}{5} = n_\mathrm{E}(\mathrm{MnO_4^-}) = C_\mathrm{B} \times V_\mathrm{E}
  $$

  > **7. Démarche.** On applique la relation, puis on tient compte du fait qu’on n’a titré que $20,0$ mL sur $100,0$ mL.

  $$
  n_\mathrm{titré}(\mathrm{Fe^{2+}}) = 5 \times 5,00 \times 10^{-3} \times 15,0 \times 10^{-3} = 3,75 \times 10^{-4}\ \text{mol}
  $$

  $$
  n_\text{comprimé}(\mathrm{Fe^{2+}}) = \frac{100,0}{20,0} \times 3,75 \times 10^{-4} = 1,875 \times 10^{-3}\ \text{mol}.
  $$

  > **8. Démarche.** $m = n \times M$, puis écart relatif $= \dfrac{|m_\text{mesurée} - m_\text{notice}|}{m_\text{notice}}$.

  $$
  m(\mathrm{Fe}) = 1,875 \times 10^{-3} \times 55,8 \approx 0,105\ \text{g} = 105\ \text{mg}.
  $$

  Le calcul non arrondi donne $104,6$ mg, soit un écart relatif de $\dfrac{105 - 104,6}{105} \approx 0,4$ % : le résultat est en très bon accord avec la notice.

  **À retenir.** Dans un titrage, on suit la quantité de matière étape par étape : quantité de titrant à l’équivalence, quantité de titré dans le prélèvement, puis dans tout l’échantillon (en tenant compte de la fraction prélevée).
---
