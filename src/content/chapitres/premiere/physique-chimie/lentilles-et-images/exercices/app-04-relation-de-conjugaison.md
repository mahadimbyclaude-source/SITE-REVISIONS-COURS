---
titre: Utiliser la relation de conjugaison
type: application
notion: Relation de conjugaison
difficulte: Facile
ordre: 4

enonce: |
  Une lentille convergente a une distance focale $f' = 20$ cm.

  1. Calculer la position $\overline{OA'}$ de l’image d’un objet placé à $60$ cm avant la lentille.
  2. Même question pour un objet placé à $40$ cm, puis à $30$ cm, puis à $25$ cm avant la lentille.
  3. Présenter les résultats dans un tableau. Comment se déplace l’image quand l’objet se rapproche du foyer objet $F$ ?
  4. Que se passe-t-il si l’objet est placé exactement au foyer objet ?

indices:
  - |
    Un objet placé $60$ cm avant la lentille a pour mesure algébrique $\overline{OA} = -60$ cm. On isole $\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$, puis on prend l’inverse.
  - |
    Au foyer objet, $\overline{OA} = -f'$ : calcule $\dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$.

correction: |
  > **1. Démarche.** On écrit $\overline{OA}$ avec son signe, on isole $\dfrac{1}{\overline{OA'}}$ dans la relation de conjugaison, puis on prend l’inverse. Toutes les longueurs sont en centimètres.

  $$
  \frac{1}{\overline{OA'}} = \frac{1}{20} + \frac{1}{-60} = \frac{3 - 1}{60} = \frac{1}{30}, \qquad \overline{OA'} = 30\ \text{cm}.
  $$

  > **2. Démarche.** Même calcul pour chaque position.

  - $\overline{OA} = -40$ cm : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} - \dfrac{1}{40} = \dfrac{1}{40}$, donc $\overline{OA'} = 40$ cm.
  - $\overline{OA} = -30$ cm : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} - \dfrac{1}{30} = \dfrac{1}{60}$, donc $\overline{OA'} = 60$ cm.
  - $\overline{OA} = -25$ cm : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} - \dfrac{1}{25} = \dfrac{1}{100}$, donc $\overline{OA'} = 100$ cm.

  > **3. Démarche.** On range les résultats et on observe leur évolution.

  | $\overline{OA}$ (cm) | $-60$ | $-40$ | $-30$ | $-25$ |
  | --- | --- | --- | --- | --- |
  | $\overline{OA'}$ (cm) | $30$ | $40$ | $60$ | $100$ |

  Quand l’objet se rapproche du foyer $F$, l’image s’éloigne de plus en plus de la lentille. On remarque aussi que pour $\overline{OA} = -40$ cm $= -2f'$, l’image est à $2f'$, symétrique de l’objet.

  > **4. Démarche.** On applique la relation avec $\overline{OA} = -f'$.

  $\dfrac{1}{\overline{OA'}} = \dfrac{1}{20} - \dfrac{1}{20} = 0$ : il n’y a pas de valeur finie de $\overline{OA'}$. L’image est rejetée « à l’infini » : les rayons issus d’un point de l’objet ressortent parallèles entre eux (c’est le trajet du rayon passant par $F$).

  **À retenir.** Pour trouver l’image : $\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$ avec $\overline{OA} < 0$, puis on inverse. Plus l’objet est proche du foyer objet, plus l’image est loin ; au foyer, elle est à l’infini.
---
