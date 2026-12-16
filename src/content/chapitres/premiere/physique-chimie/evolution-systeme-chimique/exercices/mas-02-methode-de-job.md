---
titre: Trouver les proportions d’une réaction par l’expérience
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 2
enonce: |
  Quand on mélange une solution de nitrate d’argent (ions $\mathrm{Ag^+}$) et une solution de chromate de potassium (ions $\mathrm{CrO_4^{2-}}$), il se forme un précipité rouge de chromate d’argent. On ne connaît pas sa formule : on la note $\mathrm{Ag}_a(\mathrm{CrO_4})_b$, et l’équation de la réaction s’écrit
  $$
  a\,\mathrm{Ag^+} + b\,\mathrm{CrO_4^{2-}} \longrightarrow \mathrm{Ag}_a(\mathrm{CrO_4})_b.
  $$

  Pour trouver $a$ et $b$, on utilise la **méthode des variations continues** : les deux solutions ont la même concentration $C = 0,100$ mol·L⁻¹ ; dans une série de tubes, on mélange un volume $V_1$ de solution de nitrate d’argent et un volume $30,0 - V_1$ (en mL) de solution de chromate, puis on filtre, on sèche et on pèse le précipité.

  | $V_1$ (mL) | $0$ | $5,0$ | $10,0$ | $15,0$ | $20,0$ | $25,0$ | $30,0$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | Masse de précipité (g) | $0$ | $0,083$ | $0,166$ | $0,249$ | $0,331$ | $0,166$ | $0$ |

  **Partie A. Exploiter les mesures**

  1. Pourquoi la masse de précipité est-elle nulle pour $V_1 = 0$ et pour $V_1 = 30,0$ mL ?
  2. Représenter la masse de précipité en fonction de $V_1$. On admet que la courbe est formée de deux segments de droite. Pour quelle valeur de $V_1$ la masse est-elle maximale ?
  3. Que peut-on dire du mélange réalisé pour cette valeur de $V_1$ ? En déduire le rapport $\dfrac{a}{b}$.
  4. L’électroneutralité du précipité impose une relation entre $a$ et $b$. Laquelle ? Retrouver la formule du chromate d’argent.

  **Partie B. Retrouver la courbe par le calcul**

  On utilise désormais l’équation $2\,\mathrm{Ag^+} + \mathrm{CrO_4^{2-}} \longrightarrow \mathrm{Ag_2CrO_4}$.

  5. Exprimer, en fonction de $V_1$ (en mL), les quantités de matière initiales $n(\mathrm{Ag^+})$ et $n(\mathrm{CrO_4^{2-}})$.
  6. Déterminer l’avancement maximal $x_\text{max}$ en fonction de $V_1$, en distinguant deux cas selon le réactif limitant.
  7. Sachant que $M(\mathrm{Ag_2CrO_4}) = 331,7$ g·mol⁻¹, calculer la masse de précipité attendue pour $V_1 = 10,0$ mL et pour $V_1 = 25,0$ mL, et comparer au tableau.
  8. Montrer que la masse maximale est obtenue pour un mélange stœchiométrique, et la calculer.
indices:
  - |
    Piste générale : il faut les deux types d’ions pour former le précipité. Tant qu’un réactif est limitant, la masse de précipité est proportionnelle à sa quantité, donc varie linéairement avec $V_1$. Au maximum, aucun réactif n’est « gaspillé ».
  - |
    Plus précis : la masse est maximale pour $V_1 = 20,0$ mL, c’est-à-dire $n(\mathrm{Ag^+}) = 2\,n(\mathrm{CrO_4^{2-}})$. Pour la question 6, $x_\text{max} = \dfrac{n(\mathrm{Ag^+})}{2}$ si $\mathrm{Ag^+}$ est limitant, et $x_\text{max} = n(\mathrm{CrO_4^{2-}})$ sinon ; la frontière est $V_1 = 20,0$ mL.
correction: |
  > **1. Démarche.** Le précipité contient les deux ions : sans l’un d’eux, il ne peut pas se former.

  Pour $V_1 = 0$, il n’y a pas d’ions argent ; pour $V_1 = 30,0$ mL, il n’y a pas d’ions chromate. Il manque un réactif, donc aucun précipité ne se forme.

  > **2. Démarche.** On place les points ; les deux segments se coupent au maximum.

  Les points de $V_1 = 0$ à $V_1 = 20,0$ mL sont alignés (la masse augmente d’environ $0,083$ g tous les $5,0$ mL), de même que ceux de $20,0$ mL à $30,0$ mL (la masse diminue de $0,166$ g tous les $5,0$ mL). La masse est maximale pour $V_1 = 20,0$ mL.

  > **3. Démarche.** Au maximum, les deux réactifs sont épuisés en même temps : c’est le mélange stœchiométrique.

  Pour $V_1 = 20,0$ mL, on a mélangé $n(\mathrm{Ag^+}) = 0,100 \times 20,0 \times 10^{-3} = 2,00 \times 10^{-3}$ mol et $n(\mathrm{CrO_4^{2-}}) = 0,100 \times 10,0 \times 10^{-3} = 1,00 \times 10^{-3}$ mol. Le mélange est stœchiométrique : les deux réactifs sont dans les proportions de l’équation, donc $\dfrac{a}{b} = \dfrac{n(\mathrm{Ag^+})}{n(\mathrm{CrO_4^{2-}})} = \dfrac{2,00 \times 10^{-3}}{1,00 \times 10^{-3}} = 2$.

  > **4. Démarche.** Un précipité est électriquement neutre : la somme des charges positives compense celle des charges négatives.

  $a$ ions $\mathrm{Ag^+}$ apportent la charge $+a$, et $b$ ions $\mathrm{CrO_4^{2-}}$ la charge $-2b$ : la neutralité impose $a = 2b$, ce qui est cohérent avec la question 3. Avec les plus petits entiers, $a = 2$ et $b = 1$ : la formule est $\mathrm{Ag_2CrO_4}$.

  > **5. Démarche.** $n = C \times V$, avec les volumes convertis en litres.

  $n(\mathrm{Ag^+}) = 0,100 \times V_1 \times 10^{-3} = 1,00 \times 10^{-4}\,V_1$ mol et $n(\mathrm{CrO_4^{2-}}) = 1,00 \times 10^{-4}\,(30,0 - V_1)$ mol ($V_1$ en mL).

  > **6. Démarche.** On calcule l’avancement maximal pour chaque réactif supposé limitant ; le plus petit l’emporte.

  - Si les ions argent sont limitants : $n(\mathrm{Ag^+}) - 2x_\text{max} = 0$, donc $x_\text{max} = 5,00 \times 10^{-5}\,V_1$.
  - Si les ions chromate sont limitants : $x_\text{max} = 1,00 \times 10^{-4}\,(30,0 - V_1)$.

  Les ions argent sont limitants si $5,00 \times 10^{-5}\,V_1 \leq 1,00 \times 10^{-4}\,(30,0 - V_1)$, soit $V_1 \leq 60,0 - 2V_1$, soit $V_1 \leq 20,0$ mL. Donc :

  $$
  x_\text{max} = 5,00 \times 10^{-5}\,V_1 \ \text{ si } V_1 \leq 20,0 \text{ mL}, \qquad x_\text{max} = 1,00 \times 10^{-4}\,(30,0 - V_1) \ \text{ si } V_1 \geq 20,0 \text{ mL}.
  $$

  > **7. Démarche.** On calcule $x_\text{max}$, qui est la quantité de précipité formé, puis $m = x_\text{max} \times M$.

  - $V_1 = 10,0$ mL : $x_\text{max} = 5,00 \times 10^{-4}$ mol et $m = 5,00 \times 10^{-4} \times 331,7 \approx 0,166$ g.
  - $V_1 = 25,0$ mL : $x_\text{max} = 1,00 \times 10^{-4} \times 5,0 = 5,0 \times 10^{-4}$ mol et $m \approx 0,166$ g.

  Ces valeurs correspondent au tableau.

  > **8. Démarche.** $x_\text{max}$ est croissant puis décroissant en $V_1$ : le maximum est à la frontière entre les deux cas, c’est-à-dire quand les deux réactifs sont limitants en même temps.

  Sur $[0\,;\,20,0]$, $x_\text{max}$ augmente avec $V_1$ ; sur $[20,0\,;\,30,0]$, il diminue. Le maximum est atteint pour $V_1 = 20,0$ mL, où les deux expressions sont égales : les deux réactifs sont entièrement consommés, c’est le mélange stœchiométrique. Alors $x_\text{max} = 1,00 \times 10^{-3}$ mol et $m = 1,00 \times 10^{-3} \times 331,7 \approx 0,332$ g.

  **À retenir.** L’avancement maximal est le plus petit des avancements qui épuisent chacun des réactifs. Quand on fait varier les proportions d’un mélange, la quantité de produit est maximale pour le mélange stœchiométrique : c’est ce qui permet de retrouver expérimentalement les coefficients d’une équation.
---
