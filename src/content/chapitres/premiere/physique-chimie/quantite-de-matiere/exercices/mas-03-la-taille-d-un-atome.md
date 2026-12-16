---
titre: La taille d’un atome avec une balance
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - quantite-de-matiere
  - Description de la matière (Seconde)
ordre: 3
enonce: |
  Peut-on estimer la taille d’un atome avec une simple balance et une éprouvette ? Oui, si l’on accepte un modèle très simple : dans un solide ou un liquide, les entités sont « empilées » sans vide entre elles, et chacune occupe un petit cube d’arête $a$.

  Données : $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹.

  | Espèce | Cuivre $\mathrm{Cu}$ | Or $\mathrm{Au}$ | Eau $\mathrm{H_2O}$ |
  | --- | --- | --- | --- |
  | Masse molaire (g·mol⁻¹) | $63,5$ | $197,0$ | $18,0$ |
  | Masse volumique (g·cm⁻³) | $8,96$ | $19,3$ | $1,00$ |

  **Partie A. Le modèle des petits cubes**

  1. On considère une mole de cuivre. Calculer sa masse, puis le volume qu’elle occupe.
  2. En déduire le volume $v$ occupé par un atome de cuivre, puis l’arête $a$ du petit cube, en mètres.
  3. Montrer que, de façon générale, $a = \left(\dfrac{M}{\rho \times N_\mathrm{A}}\right)^{\frac{1}{3}}$, et calculer $a$ pour l’or et pour l’eau.
  4. Les valeurs trouvées sont-elles cohérentes avec l’ordre de grandeur de la taille d’un atome vu en Seconde ?

  **Partie B. La feuille d’or**

  Un batteur d’or martèle $1,0$ g d’or jusqu’à obtenir une feuille de $0,50$ m².

  5. Calculer l’épaisseur de la feuille.
  6. Combien de couches d’atomes cette feuille contient-elle, dans le modèle des petits cubes ?
  7. Combien d’atomes d’or y a-t-il au total dans la feuille ? Retrouver ce nombre d’une autre façon, à partir de la surface de la feuille et du nombre de couches.

  **Partie C. Les limites du modèle**

  8. En réalité, dans le cuivre solide, les atomes sont des sphères qui occupent seulement $74$ % du volume. Le rayon d’une sphère de volume $V$ est $r = \left(\dfrac{3V}{4\pi}\right)^{\frac{1}{3}}$. Estimer le rayon d’un atome de cuivre dans ce modèle plus réaliste, et comparer à la valeur tabulée $r = 128$ pm.
indices:
  - |
    Piste générale : $m = n \times M$ et $V = \dfrac{m}{\rho}$. Le volume par entité est le volume d’une mole divisé par $N_\mathrm{A}$. Attention : $1$ cm³ $= 10^{-6}$ m³, donc une longueur en centimètres se convertit en mètres en multipliant par $10^{-2}$.
  - |
    Plus précis : pour le cuivre, $V_\text{mole} = \dfrac{63,5}{8,96} \approx 7,09$ cm³, puis $v \approx 1,18 \times 10^{-23}$ cm³ et $a = v^{\frac{1}{3}}$. Pour la feuille, épaisseur $e = \dfrac{V}{S} = \dfrac{m}{\rho \times S}$, avec $S$ en cm².
correction: |
  > **1. Démarche.** Une mole a pour masse la masse molaire ; son volume s’obtient avec la masse volumique.

  Une mole de cuivre a une masse $m = 63,5$ g, et occupe un volume $V = \dfrac{m}{\rho} = \dfrac{63,5}{8,96} \approx 7,09$ cm³.

  > **2. Démarche.** On partage le volume d’une mole entre ses $N_\mathrm{A}$ atomes, puis on prend la racine cubique ; on convertit en mètres à la fin.

  $$
  v = \frac{V}{N_\mathrm{A}} \approx \frac{7,087}{6,02 \times 10^{23}} \approx 1,18 \times 10^{-23}\ \text{cm}^3, \qquad a = v^{\frac{1}{3}} \approx 2,28 \times 10^{-8}\ \text{cm} \approx 2,3 \times 10^{-10}\ \text{m}.
  $$

  > **3. Démarche.** On refait le calcul littéralement : $v = \dfrac{M}{\rho \times N_\mathrm{A}}$ et $a^3 = v$.

  Le volume d’une mole est $\dfrac{M}{\rho}$, donc $v = \dfrac{M}{\rho \times N_\mathrm{A}}$ et $a = v^{\frac{1}{3}} = \left(\dfrac{M}{\rho \times N_\mathrm{A}}\right)^{\frac{1}{3}}$.

  - Or : $v = \dfrac{197,0}{19,3 \times 6,02 \times 10^{23}} \approx 1,70 \times 10^{-23}$ cm³, $a \approx 2,6 \times 10^{-10}$ m.
  - Eau : $v = \dfrac{18,0}{1,00 \times 6,02 \times 10^{23}} \approx 2,99 \times 10^{-23}$ cm³, $a \approx 3,1 \times 10^{-10}$ m.

  > **4. Démarche.** On compare à l’ordre de grandeur connu, $10^{-10}$ m.

  Les trois valeurs sont de l’ordre de $10^{-10}$ m, l’ordre de grandeur de la taille d’un atome. La molécule d’eau, formée de trois atomes, est un peu plus grosse que les atomes métalliques, ce qui est cohérent.

  > **5. Démarche.** Le volume de la feuille est celui de la masse d’or ; l’épaisseur est ce volume divisé par la surface (en cm², $0,50$ m² $= 5\,000$ cm²).

  $$
  V = \frac{m}{\rho} = \frac{1,0}{19,3} \approx 5,2 \times 10^{-2}\ \text{cm}^3, \qquad e = \frac{V}{S} \approx \frac{5,18 \times 10^{-2}}{5\,000} \approx 1,0 \times 10^{-5}\ \text{cm} = 1,0 \times 10^{-7}\ \text{m}.
  $$

  La feuille a une épaisseur d’environ $0,1$ µm, des centaines de fois plus fine qu’un cheveu.

  > **6. Démarche.** On divise l’épaisseur par l’arête d’un petit cube d’or.

  $$
  \frac{e}{a} \approx \frac{1,04 \times 10^{-7}}{2,57 \times 10^{-10}} \approx 4 \times 10^{2}.
  $$

  La feuille contient environ $400$ couches d’atomes : elle est très fine à notre échelle, mais encore épaisse à l’échelle des atomes.

  > **7. Démarche.** Première méthode : $N = \dfrac{m}{M} \times N_\mathrm{A}$. Seconde méthode : nombre d’atomes par couche ($\frac{S}{a^2}$) multiplié par le nombre de couches.

  $$
  N = \frac{1,0}{197,0} \times 6,02 \times 10^{23} \approx 3,1 \times 10^{21}\ \text{atomes}.
  $$

  Par couche : $\dfrac{S}{a^2} = \dfrac{0,50}{\left(2,57 \times 10^{-10}\right)^2} \approx 7,6 \times 10^{18}$ atomes ; avec environ $403$ couches : $7,6 \times 10^{18} \times 403 \approx 3,1 \times 10^{21}$ atomes. Les deux méthodes concordent : c’est normal, puisque $\dfrac{S}{a^2} \times \dfrac{e}{a} = \dfrac{V}{a^3}$, le volume divisé par le volume d’un atome.

  > **8. Démarche.** Chaque sphère occupe en moyenne le volume $v$ de la question 2, mais seuls $74$ % de ce volume sont « pleins » : le volume d’une sphère est $0,74\,v$.

  Volume d’un atome : $V_\text{sphère} = 0,74 \times 1,18 \times 10^{-23} \approx 8,7 \times 10^{-24}$ cm³ $= 8,7 \times 10^{-30}$ m³. Alors

  $$
  r = \left(\frac{3 \times 8,7 \times 10^{-30}}{4\pi}\right)^{\frac{1}{3}} \approx 1,28 \times 10^{-10}\ \text{m} = 128\ \text{pm}.
  $$

  On retrouve la valeur tabulée : avec une balance, une éprouvette et la constante d’Avogadro, on « mesure » un atome.

  **À retenir.** Le volume occupé par une entité dans un solide ou un liquide est $\dfrac{M}{\rho \times N_\mathrm{A}}$ : la masse molaire et la masse volumique relient l’échelle macroscopique à l’échelle des atomes. Pour une longueur, on prend la racine cubique d’un volume.
---
