---
titre: Corriger la presbytie
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - lentilles-et-images
ordre: 3

enonce: |
  On modélise l’œil par une lentille convergente (le cristallin), de vergence variable, et un écran (la rétine) situé à $17$ mm du cristallin. On admet que deux lentilles minces accolées se comportent comme une seule lentille dont la vergence est la **somme** des vergences.

  **Partie A. Un œil jeune**

  1. Calculer la vergence $C_0$ du cristallin au repos, quand l’œil regarde un objet très éloigné.
  2. Un œil jeune voit net jusqu’à $25$ cm. Calculer la vergence maximale $C_\text{max}$ de son cristallin, et l’amplitude d’accommodation $C_\text{max} - C_0$.

  **Partie B. Un œil presbyte**

  Avec l’âge, le cristallin perd de sa souplesse. Pour une personne de $55$ ans, la vergence du cristallin ne peut plus dépasser $60,0\ \delta$.

  3. Calculer la distance minimale à laquelle cette personne voit net. Peut-elle lire un journal tenu à $25$ cm ?
  4. On lui propose des lunettes de lecture : une lentille mince convergente, de vergence $C_\ell$, placée contre l’œil. Quelle vergence $C_\ell$ faut-il pour qu’elle voie net à $25$ cm en accommodant au maximum ? Arrondir à la dioptrie supérieure.
  5. Avec des lunettes de $+3\ \delta$, quelle est la distance maximale à laquelle elle voit net, son cristallin étant au repos ? Expliquer pourquoi elle doit retirer ses lunettes pour regarder au loin.
  6. Expliquer le principe des « verres progressifs ».

indices:
  - |
    $C = \dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$ avec $\overline{OA'} = 0,017$ m (rétine) et les longueurs en mètres. Pour un objet très éloigné, $\dfrac{1}{\overline{OA}} \approx 0$.
  - |
    Question 3 : $\dfrac{1}{\overline{OA}} = \dfrac{1}{\overline{OA'}} - C_\text{max}$. Question 4 : la vergence totale nécessaire est celle d’un œil qui voit net à $25$ cm. Question 5 : au repos, la vergence totale vaut $C_0 + 3$.

correction: |
  > **1. Démarche.** Objet très éloigné : l’image est au foyer, qui doit être sur la rétine.

  $C_0 = \dfrac{1}{0,017} \approx 58,8\ \delta$.

  > **2. Démarche.** Relation de conjugaison avec $\overline{OA} = -0,25$ m, puis différence.

  $C_\text{max} = \dfrac{1}{0,017} - \dfrac{1}{-0,25} \approx 58,8 + 4,0 = 62,8\ \delta$. L’amplitude d’accommodation vaut $4,0\ \delta$.

  > **3. Démarche.** On cherche la position $\overline{OA}$ de l’objet le plus proche vu net, celui pour lequel la vergence vaut $60,0\ \delta$.

  $$
  \frac{1}{\overline{OA}} = \frac{1}{\overline{OA'}} - C_\text{max} \approx 58,8 - 60,0 = -1,2\ \text{m}^{-1}, \qquad \overline{OA} \approx -0,85\ \text{m}.
  $$

  Elle ne voit net qu’au-delà de $85$ cm environ : elle ne peut pas lire un journal à $25$ cm.

  > **4. Démarche.** Pour voir net à $25$ cm, la vergence **totale** (cristallin + lunettes) doit atteindre $62,8\ \delta$ ; le cristallin fournit au plus $60,0\ \delta$.

  $C_\ell = 62,8 - 60,0 = 2,8\ \delta$, soit des lunettes de $+3\ \delta$.

  > **5. Démarche.** Au repos, la vergence totale est $C_0 + 3$. On cherche l’objet dont l’image se forme alors sur la rétine.

  $\dfrac{1}{\overline{OA}} = \dfrac{1}{0,017} - (58,8 + 3,0) \approx -3,0\ \text{m}^{-1}$, donc $\overline{OA} \approx -0,33$ m. Avec ses lunettes, elle ne voit net qu’en deçà de $33$ cm environ : l’œil, devenu trop convergent, forme l’image d’un objet lointain avant la rétine. Elle doit retirer ses lunettes pour voir de loin.

  > **6. Démarche.** On cherche comment avoir une vergence adaptée à la fois de loin et de près.

  Un verre progressif a une vergence qui varie du haut vers le bas : nulle (ou faible) en haut pour regarder au loin, environ $+3\ \delta$ en bas pour lire. La personne regarde par le haut du verre pour voir loin et par le bas pour lire.

  **À retenir.** Dans l’œil, $\overline{OA'}$ est fixe : la vergence nécessaire est $C = \dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}}$. Une lentille correctrice ajoute sa vergence à celle du cristallin pour compenser ce qui manque.
---
