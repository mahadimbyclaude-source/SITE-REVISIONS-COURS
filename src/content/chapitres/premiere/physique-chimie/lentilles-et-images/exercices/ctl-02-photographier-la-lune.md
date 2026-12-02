---
titre: Photographier la Lune
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - lentilles-et-images
  - Puissances de dix et écriture scientifique (Seconde)
ordre: 2

enonce: |
  On veut photographier la pleine Lune. Son diamètre est $D = 3\,474$ km et sa distance à la Terre $L = 384\,400$ km. L’objectif de l’appareil est modélisé par une lentille convergente de distance focale $f'$, et le capteur mesure $24$ mm de haut sur $36$ mm de large, avec $4\,000 \times 6\,000$ pixels.

  1. La Lune peut-elle être considérée comme un objet « à l’infini » pour un objectif de distance focale $f' = 50$ mm ? Où se forme son image ?
  2. On note $B$ le bord supérieur de la Lune, et $B'$ son image. En considérant le rayon issu de $B$ qui passe par le centre optique, montrer que le diamètre $d$ de l’image vérifie $\dfrac{d}{f'} = \dfrac{D}{L}$.
  3. Calculer le diamètre de l’image de la Lune avec l’objectif de $50$ mm.
  4. Calculer la taille d’un pixel, puis le nombre de pixels couverts par le diamètre de la Lune. La photo sera-t-elle détaillée ?
  5. On utilise un téléobjectif de distance focale $600$ mm. Reprendre les questions 3 et 4.
  6. Quelle distance focale faudrait-il pour que l’image de la Lune occupe toute la hauteur du capteur ? Commenter.

indices:
  - |
    Question 1 : compare $L$ à $f'$. Un objet très éloigné donne une image dans le plan focal image, à la distance $f'$ de la lentille. Question 2 : les triangles formés par le rayon passant par $O$, de part et d’autre de la lentille, sont semblables (configuration de Thalès).
  - |
    Question 4 : $24$ mm pour $4\,000$ pixels. Question 6 : on veut $d = 24$ mm, donc $f' = d \times \dfrac{L}{D}$.

correction: |
  > **1. Démarche.** On compare la distance de l’objet à la distance focale : si elle est immense, $\dfrac{1}{\overline{OA}}$ est négligeable devant $\dfrac{1}{f'}$.

  $L = 384\,400$ km $\approx 3,8 \times 10^{11}$ mm, soit environ $8 \times 10^{9}$ fois la distance focale. $\dfrac{1}{\overline{OA}}$ est négligeable devant $\dfrac{1}{f'}$, donc $\overline{OA'} \approx f'$ : l’image se forme dans le plan focal image, où il faut placer le capteur.

  > **2. Démarche.** Le rayon issu de $B$ qui passe par $O$ n’est pas dévié. Il forme, avec l’axe optique, deux triangles semblables : l’un du côté de la Lune (hauteur $\dfrac{D}{2}$, distance $L$), l’autre du côté du capteur (hauteur $\dfrac{d}{2}$, distance $f'$).

  Par Thalès, $\dfrac{\frac{d}{2}}{f'} = \dfrac{\frac{D}{2}}{L}$, d’où $\dfrac{d}{f'} = \dfrac{D}{L}$. Le rapport $\dfrac{D}{L}$ est le diamètre apparent de la Lune (un angle, en radians).

  > **3. Démarche.** On isole $d$ et on calcule, en gardant les deux longueurs $D$ et $L$ dans la même unité.

  $\dfrac{D}{L} = \dfrac{3\,474}{384\,400} \approx 9,04 \times 10^{-3}$, donc $d = f' \times \dfrac{D}{L} \approx 50 \times 9,04 \times 10^{-3} \approx 0,45$ mm.

  > **4. Démarche.** Taille d’un pixel = hauteur du capteur divisée par le nombre de pixels sur cette hauteur.

  Un pixel mesure $\dfrac{24}{4\,000} = 6,0 \times 10^{-3}$ mm. Le diamètre de la Lune couvre $\dfrac{0,45}{6,0 \times 10^{-3}} \approx 75$ pixels : la Lune n’est qu’un petit disque, avec peu de détails.

  > **5. Démarche.** Même calcul : $d$ est proportionnel à $f'$.

  $d \approx 600 \times 9,04 \times 10^{-3} \approx 5,4$ mm, soit environ $900$ pixels : douze fois plus de détails dans chaque direction.

  > **6. Démarche.** On veut $d = 24$ mm, et l’on isole $f'$.

  $f' = d \times \dfrac{L}{D} = \dfrac{24}{9,04 \times 10^{-3}} \approx 2,7 \times 10^{3}$ mm, soit environ $2,7$ m. Un objectif aussi long est encombrant ; on utilise plutôt une lunette astronomique ou un télescope.

  **À retenir.** Pour un objet très éloigné, l’image se forme au foyer image, et sa taille est proportionnelle à la distance focale : $d = f' \times \dfrac{D}{L}$. C’est pourquoi on utilise des objectifs de grande distance focale pour photographier des objets lointains.
---
