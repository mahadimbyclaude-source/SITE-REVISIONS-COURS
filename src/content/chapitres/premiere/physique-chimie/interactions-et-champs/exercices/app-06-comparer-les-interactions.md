---
titre: Comparer les interactions dans un noyau
type: application
notion: Gravitation universelle
difficulte: Moyen
ordre: 6

enonce: |
  Le noyau d’hélium contient deux protons et deux neutrons. On considère deux protons distants de $d = 2,0 \times 10^{-15}$ m.

  Données : $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $e = 1,6 \times 10^{-19}$ C ; $m_p = 1,67 \times 10^{-27}$ kg.

  1. Calculer la valeur de la force électrostatique entre les deux protons. Est-elle attractive ou répulsive ?
  2. Calculer la valeur de la force gravitationnelle entre les deux protons.
  3. Calculer le quotient de ces deux forces. Conclure.
  4. D’après les questions précédentes, le noyau devrait éclater. Quelle interaction assure sa cohésion ? Que peut-on dire de son intensité à cette distance ?
  5. Pourquoi cette interaction ne se manifeste-t-elle pas entre deux noyaux voisins dans une molécule ?

indices:
  - |
    Deux protons portent des charges de même signe.
  - |
    Les interactions forte et faible n’agissent qu’à des distances de l’ordre de la taille du noyau.

correction: |
  > **1. Démarche.** On applique la loi de Coulomb avec deux charges $+e$.

  $$
  F_\text{é} = k\,\frac{e^2}{d^2} = 9,0 \times 10^{9} \times \frac{(1,6 \times 10^{-19})^2}{(2,0 \times 10^{-15})^2} = 9,0 \times 10^{9} \times \frac{2,56 \times 10^{-38}}{4,0 \times 10^{-30}} \approx 58\ \text{N}
  $$

  Les deux charges sont positives : la force est **répulsive**. C’est une force énorme pour des particules aussi légères.

  > **2. Démarche.** On applique la loi de la gravitation avec deux masses $m_p$.

  $$
  F_\text{g} = G\,\frac{m_p^2}{d^2} = 6,67 \times 10^{-11} \times \frac{(1,67 \times 10^{-27})^2}{(2,0 \times 10^{-15})^2} \approx 4,7 \times 10^{-35}\ \text{N}
  $$

  > **3. Démarche.** On divise la plus grande force par la plus petite.

  $$
  \frac{F_\text{é}}{F_\text{g}} \approx \frac{58}{4,7 \times 10^{-35}} \approx 1,2 \times 10^{36}
  $$

  La force électrostatique est environ $10^{36}$ fois plus intense : la gravitation est totalement négligeable dans un noyau.

  > **4. Démarche.** Une répulsion de $58$ N n’est pas compensée par la gravitation : il faut une autre interaction, attractive et plus intense.

  C’est l’**interaction forte**, qui attire entre eux protons et neutrons. À cette distance, elle est encore plus intense que la répulsion électrostatique, puisqu’elle maintient le noyau.

  > **5. Démarche.** On compare la distance entre deux noyaux d’une molécule à la portée de l’interaction forte.

  L’interaction forte a une portée très courte, de l’ordre de $10^{-15}$ m. Dans une molécule, deux noyaux sont distants d’environ $10^{-10}$ m, soit $100\,000$ fois plus : l’interaction forte ne s’y fait plus sentir, et c’est l’interaction électromagnétique qui domine.

  **À retenir.** Chaque interaction domine à son échelle : la forte dans le noyau, l’électromagnétique dans l’atome et la matière, la gravitationnelle à l’échelle astronomique.
---
