---
titre: Le câble de la grue
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - resistance-des-materiaux
  - dynamique
ordre: 2

enonce: |
  Une grue de chantier lève une charge de $2,0$ t au bout d’un câble d’acier de $30$ m. Au démarrage, la charge accélère vers le haut à $0,50$ m·s⁻². On prend $g = 9,81$ m·s⁻².

  Un câble est formé de nombreux fils torsadés : sa section métallique vaut environ la moitié de l’aire du disque de même diamètre, soit $S_m = 0,5 \times \dfrac{\pi\,d^2}{4}$. L’acier des fils a une résistance à la rupture $R_m = 1\,770$ MPa ; le module d’élasticité apparent du câble vaut $E = 100\,000$ MPa. Pour le levage, la réglementation impose un **coefficient d’utilisation** de $5$ : la charge de rupture du câble doit valoir au moins $5$ fois l’effort maximal.

  **Partie A. L’effort dans le câble**

  1. Calculer la tension du câble quand la charge est immobile, puis pendant l’accélération.

  **Partie B. Choisir le câble**

  2. Calculer la section métallique minimale, puis le diamètre minimal du câble. Les diamètres disponibles vont de millimètre en millimètre : lequel choisir ?
  3. Pour ce câble, calculer la contrainte dans les fils pendant l’accélération et le coefficient d’utilisation réel.
  4. Pourquoi dimensionne-t-on ici à la rupture, avec un grand coefficient, et non à la limite élastique ?

  **Partie C. L’élasticité du câble**

  5. Calculer l’allongement du câble de $30$ m pendant l’accélération.
  6. À l’arrêt brusque du treuil, la charge continue de monter un peu, puis oscille. Expliquer ce « rebond » à l’aide de la question 5, et dire pourquoi les grutiers démarrent et freinent progressivement.

indices:
  - |
    PFD sur la charge, axe vers le haut : $T - m\,g = m\,a$.
  - |
    Charge de rupture $= R_m \times S_m \geq 5\,T$, d’où $S_m \geq \dfrac{5\,T}{R_m}$ et $\dfrac{\pi\,d^2}{4} = 2\,S_m$. Allongement : $\Delta L = \dfrac{\sigma\,L}{E}$.

correction: |
  > **1. Démarche.** À l’arrêt, $T = m\,g$ ; pendant l’accélération, $T = m\,(g + a)$.

  $T_0 = 2\,000 \times 9,81 = 19\,620$ N et $T = 2\,000 \times 10,31 = 20\,620$ N.

  > **2. Démarche.** $S_m \geq \dfrac{5\,T}{R_m}$, puis $d = \sqrt{\dfrac{4 \times 2\,S_m}{\pi}}$.

  $S_m \geq \dfrac{5 \times 20\,620}{1\,770} \approx 58,2$ mm², donc $\dfrac{\pi\,d^2}{4} \geq 116,5$ mm² et $d \geq 12,2$ mm. On choisit un câble de $13$ mm.

  > **3. Démarche.** $S_m = 0,5 \times \dfrac{\pi \times 13^2}{4} \approx 66,4$ mm², puis $\sigma = \dfrac{T}{S_m}$.

  $\sigma = \dfrac{20\,620}{66,4} \approx 311$ MPa, et le coefficient d’utilisation vaut $\dfrac{1\,770}{311} \approx 5,7 \geq 5$.

  > **4. Démarche.** On pense aux particularités d’un câble.

  Les fils d’un câble, très résistants mais peu ductiles, n’ont pas de limite élastique nette ; ils s’usent (frottements, pliages sur les poulies) et perdent des fils au cours du temps. Comme une rupture serait catastrophique, on raisonne directement sur la rupture, avec un coefficient élevé qui couvre l’usure, les chocs et la fatigue.

  > **5. Démarche.** Loi de Hooke avec le module apparent du câble.

  $\Delta L = \dfrac{311 \times 30\,000}{100\,000} \approx 93$ mm, soit environ $9$ cm.

  > **6. Démarche.** On assimile le câble à un ressort.

  Le câble se comporte comme un ressort tendu de plusieurs centimètres : à l’arrêt brusque, la charge, emportée par sa vitesse, continue à monter en détendant le câble, puis redescend et oscille. Un freinage brutal augmente l’accélération (en valeur absolue), donc la tension et les oscillations : les démarrages et arrêts progressifs limitent les surcharges dynamiques et le balancement.

  **À retenir.** Le PFD donne l’effort dynamique, la RDM permet de choisir la section. Les câbles de levage se dimensionnent à la rupture avec un coefficient d’au moins $5$, et leur élasticité impose des mouvements progressifs.
---
