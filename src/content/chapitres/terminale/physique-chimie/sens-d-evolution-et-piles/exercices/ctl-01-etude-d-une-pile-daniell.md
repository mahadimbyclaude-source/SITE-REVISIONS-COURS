---
titre: Étude d’une pile Daniell
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - sens-d-evolution-et-piles
  - Oxydoréduction (Première)
ordre: 1

enonce: |
  Une pile Daniell est constituée de deux demi-piles de $100$ mL chacune : une lame de zinc de $5,0$ g dans une solution de sulfate de zinc à $0,10$ mol·L⁻¹, une lame de cuivre dans une solution de sulfate de cuivre(II) à $0,10$ mol·L⁻¹. Pour $\mathrm{Zn + Cu^{2+} \rightleftarrows Zn^{2+} + Cu}$, $K \approx 10^{37}$. Données : $F = 96\,500$ C·mol⁻¹ ; $M(\mathrm{Zn}) = 65,4$ g·mol⁻¹ ; $M(\mathrm{Cu}) = 63,5$ g·mol⁻¹.

  **Partie A. Le fonctionnement**

  1. Calculer $Q_{r,i}$ et prévoir le sens d’évolution du système.
  2. En déduire les réactions aux électrodes, la polarité de la pile et le sens de circulation des électrons.

  **Partie B. La décharge**

  La pile débite un courant constant $I = 50$ mA.

  3. Calculer la quantité d’électrons échangée en $2,0$ h.
  4. En déduire les concentrations en ions cuivre(II) et zinc(II) au bout de $2,0$ h.
  5. Déterminer le réactif limitant et la capacité de la pile.
  6. Combien de temps la pile peut-elle débiter ce courant ? Quelle masse de zinc a alors disparu ?

indices:
  - |
    $n(\mathrm{e^-}) = \dfrac{I\,\Delta t}{F}$ ; deux électrons par ion cuivre(II).
  - |
    Comparer $n(\mathrm{Zn})$ et $n(\mathrm{Cu^{2+}})$.

correction: |
  > **1. Démarche.** $Q_{r,i} = \dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]} = \dfrac{0,10}{0,10}$.

  $Q_{r,i} = 1 < K$ : évolution dans le sens direct.

  > **2. Démarche.** Le zinc est oxydé.

  Anode (pôle $-$) : $\mathrm{Zn \longrightarrow Zn^{2+} + 2\,e^-}$ ; cathode (pôle $+$) : $\mathrm{Cu^{2+} + 2\,e^- \longrightarrow Cu}$. Les électrons vont du zinc au cuivre dans le circuit extérieur.

  > **3. Démarche.** $n(\mathrm{e^-}) = \dfrac{I\,\Delta t}{F}$.

  $n(\mathrm{e^-}) = \dfrac{0,050 \times 7\,200}{96\,500} \approx 3,7 \times 10^{-3}$ mol.

  > **4. Démarche.** $\dfrac{n(\mathrm{e^-})}{2} \approx 1,9 \times 10^{-3}$ mol d’ions cuivre(II) consommés et d’ions zinc(II) formés.

  $[\mathrm{Cu^{2+}}] = \dfrac{1,0 \times 10^{-2} - 1,9 \times 10^{-3}}{0,100} \approx 8,1 \times 10^{-2}$ mol·L⁻¹ ; $[\mathrm{Zn^{2+}}] \approx 0,12$ mol·L⁻¹.

  > **5. Démarche.** $n(\mathrm{Zn}) = \dfrac{5,0}{65,4} \approx 7,6 \times 10^{-2}$ mol ; $n(\mathrm{Cu^{2+}}) = 1,0 \times 10^{-2}$ mol.

  Les ions cuivre(II) sont limitants : $Q = 2 \times 1,0 \times 10^{-2} \times 96\,500 = 1,93 \times 10^{3}$ C.

  > **6. Démarche.** $\Delta t = \dfrac{Q}{I}$ ; $m = n \times M$.

  $\Delta t = \dfrac{1\,930}{0,050} \approx 3,9 \times 10^{4}$ s, soit environ $10,7$ h. Il a disparu $1,0 \times 10^{-2} \times 65,4 \approx 0,65$ g de zinc.

  **À retenir.** Le critère d’évolution fixe la polarité d’une pile ; la quantité d’électrons échangés, $\dfrac{I\,\Delta t}{F}$, relie le fonctionnement électrique aux quantités de matière.
---
