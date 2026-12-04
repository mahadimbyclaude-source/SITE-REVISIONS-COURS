---
titre: Les colorants d’un sirop de menthe
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - dosages
  - quantite-de-matiere
  - couleurs-et-vision
ordre: 1

enonce: |
  Un sirop de menthe doit sa couleur verte à deux colorants : la tartrazine (E102), jaune, et le bleu patenté (E131). On veut doser la tartrazine.

  Données :
  - la tartrazine absorbe surtout vers $430$ nm ; le bleu patenté absorbe surtout vers $640$ nm et presque pas à $430$ nm ;
  - $M(\text{E102}) = 534$ g·mol⁻¹ ;
  - dose journalière admissible (DJA) de la tartrazine : $7,5$ mg par kilogramme de masse corporelle.

  **Partie A. Couleurs**

  1. Expliquer la couleur jaune de la tartrazine et la couleur bleue du bleu patenté.
  2. Pourquoi le mélange des deux colorants paraît-il vert ?
  3. À quelle longueur d’onde faut-il régler le spectrophotomètre pour doser la tartrazine sans être gêné par le bleu patenté ?

  **Partie B. Étalonnage**

  On mesure l’absorbance de solutions étalons de tartrazine à cette longueur d’onde.

  <div class="tableau-defilant">

  | $C$ (µmol·L⁻¹) | $5,0$ | $10,0$ | $15,0$ | $20,0$ | $25,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,135$ | $0,270$ | $0,405$ | $0,540$ | $0,675$ |

  </div>

  4. Ces résultats vérifient-ils la loi de Beer-Lambert ? Déterminer le coefficient $k$.
  5. Le sirop est dilué $20$ fois ; la solution obtenue a une absorbance $A = 0,48$. Calculer la concentration de la tartrazine dans le sirop.

  **Partie C. Et pour la santé ?**

  6. Calculer la concentration en masse de la tartrazine dans le sirop.
  7. Un verre de boisson est préparé avec $20$ mL de sirop. Combien de verres un enfant de $30$ kg devrait-il boire dans la journée pour atteindre la DJA ?

indices:
  - |
    Une solution prend la couleur complémentaire de celle qu’elle absorbe. Le mélange absorbe à la fois le bleu (tartrazine) et l’orangé-rouge (bleu patenté).
  - |
    $k = \dfrac{A}{C}$ ; pour le sirop, calcule d’abord la concentration de la solution diluée, puis multiplie par $20$. Enfin $C_\mathrm{m} = C \times M$.

correction: |
  > **1. Démarche.** La couleur perçue est la complémentaire de la couleur absorbée.

  La tartrazine absorbe vers $430$ nm, c’est-à-dire le bleu-violet : elle paraît **jaune**. Le bleu patenté absorbe vers $640$ nm, l’orangé-rouge : il paraît **bleu**.

  > **2. Démarche.** On regarde ce que le mélange absorbe et ce qu’il laisse passer.

  Le mélange absorbe le bleu-violet et l’orangé-rouge : il ne transmet guère que le milieu du spectre, le **vert**.

  > **3. Démarche.** On cherche une longueur d’onde où seule la tartrazine absorbe.

  À $430$ nm, la tartrazine absorbe fortement et le bleu patenté presque pas : la mesure de l’absorbance ne dépend alors que de la concentration en tartrazine.

  > **4. Démarche.** On calcule $\dfrac{A}{C}$ pour chaque étalon.

  Le rapport vaut $0,027$ L·µmol⁻¹ pour tous les étalons : l’absorbance est proportionnelle à la concentration, la loi de Beer-Lambert est vérifiée avec $k = 0,027$ L·µmol⁻¹.

  > **5. Démarche.** $A = 0,48$ est dans le domaine des étalons : on calcule la concentration de la solution diluée, puis on multiplie par le facteur de dilution.

  $$
  C_\text{diluée} = \frac{0,48}{0,027} \approx 17,8\ \mu\text{mol·L}^{-1}
  \qquad
  C_\text{sirop} = 20 \times 17,8 \approx 3,6 \times 10^{2}\ \mu\text{mol·L}^{-1} = 3,6 \times 10^{-4}\ \text{mol·L}^{-1}.
  $$

  > **6. Démarche.** $C_\mathrm{m} = C \times M$.

  $$
  C_\mathrm{m} = 3,6 \times 10^{-4} \times 534 \approx 0,19\ \text{g·L}^{-1}.
  $$

  > **7. Démarche.** On calcule la masse de tartrazine dans un verre, puis la DJA de l’enfant.

  $$
  m_\text{verre} = 0,19 \times 0,020 \approx 3,8 \times 10^{-3}\ \text{g} = 3,8\ \text{mg}
  \qquad
  \text{DJA} = 7,5 \times 30 = 225\ \text{mg}
  $$

  $$
  \frac{225}{3,8} \approx 59\ \text{verres}.
  $$

  Il faudrait une soixantaine de verres par jour : la DJA n’est pas atteinte dans une consommation normale.

  **À retenir.** Pour doser une espèce dans un mélange coloré, on choisit une longueur d’onde où elle seule absorbe. On n’oublie pas le facteur de dilution avant de convertir en concentration en masse.
---
