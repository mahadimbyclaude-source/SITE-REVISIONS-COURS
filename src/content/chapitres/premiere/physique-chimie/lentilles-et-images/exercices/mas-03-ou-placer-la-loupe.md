---
titre: Où placer la loupe pour voir le plus gros ?
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - lentilles-et-images
ordre: 3
enonce: |
  Un philatéliste observe une lettre de $1,0$ mm de hauteur sur un timbre, avec une loupe de distance focale $f' = 5,0$ cm. Il garde l’œil collé contre la loupe. Il hésite : faut-il approcher ou éloigner la loupe du timbre pour voir la lettre le plus gros possible ?

  Données : relation de conjugaison $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$ ; grandissement $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$. Un œil normal voit nettement les objets situés entre $25$ cm (punctum proximum) et l’infini. Ce qui compte pour l’œil n’est pas la taille de l’image, mais l’**angle** sous lequel il la voit.

  **Partie A. Une image virtuelle**

  1. La lettre est à $4,0$ cm de la loupe. Calculer la position et la taille de l’image. Est-elle réelle ou virtuelle, droite ou renversée ?
  2. Montrer que, pour tout objet placé entre le foyer objet et la lentille ($-f' < \overline{OA} < 0$), l’image est virtuelle, droite et plus grande que l’objet. On pourra montrer que $\gamma = \dfrac{f'}{f' + \overline{OA}}$.
  3. Compléter le tableau suivant :

  | $\overline{OA}$ (cm) | $-4,5$ | $-4,0$ | $-3,0$ | $-2,5$ |
  | --- | --- | --- | --- | --- |
  | $\overline{OA'}$ (cm) | | | | |
  | $\gamma$ | | | | |

  **Partie B. L’angle compte, pas la taille**

  4. L’œil étant contre la loupe (en $O$), montrer que l’angle $\alpha'$ sous lequel il voit l’image vérifie $\tan\alpha' = \dfrac{AB}{\lvert\overline{OA}\rvert}$, quelle que soit la position de l’image. On utilisera le rayon issu de $B$ qui passe par $O$.
  5. En déduire que, pour voir la lettre sous le plus grand angle, il faut approcher la loupe le plus possible de la lettre. Quelle limite impose la vision nette ?
  6. Déterminer la position de la lettre pour laquelle l’image est au punctum proximum, à $25$ cm. Quel est alors l’angle $\alpha'$ ?

  **Partie C. Le grossissement**

  7. À l’œil nu, on voit la lettre au mieux à $25$ cm. Calculer l’angle $\alpha$ correspondant, puis le rapport $\dfrac{\tan\alpha'}{\tan\alpha}$ dans le cas de la question 6.
  8. Pour éviter de fatiguer l’œil, on place plutôt la lettre au foyer objet : l’image est à l’infini. Calculer le rapport $\dfrac{\tan\alpha'}{\tan\alpha}$ dans ce cas, et montrer qu’il vaut $\dfrac{C}{4}$, où $C$ est la vergence de la loupe en dioptries. C’est le « grossissement commercial » indiqué sur les loupes.
indices:
  - |
    Piste générale : on isole $\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$. Un rayon passant par le centre optique n’est pas dévié : l’objet $AB$ et son image $A'B'$ sont vus sous le même angle depuis $O$.
  - |
    Plus précis : pour $\overline{OA} = -4,0$ cm : $\overline{OA'} = -20$ cm et $\gamma = 5$. $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$ et $\overline{OA'} = \dfrac{f'\,\overline{OA}}{f' + \overline{OA}}$. Image au punctum proximum : $\overline{OA'} = -25$ cm, d’où $\overline{OA} \approx -4,17$ cm.
correction: |
  > **1. Démarche.** Relation de conjugaison en centimètres, puis grandissement.

  $$
  \frac{1}{\overline{OA'}} = \frac{1}{5,0} + \frac{1}{-4,0} = \frac{4,0 - 5,0}{20} = -\frac{1}{20} \iff \overline{OA'} = -20\ \text{cm}.
  $$

  $\gamma = \dfrac{-20}{-4,0} = 5,0$ : l’image mesure $5,0$ mm. Elle est **virtuelle** ($\overline{OA'} < 0$, du côté de l’objet) et **droite** ($\gamma > 0$).

  > **2. Démarche.** On exprime $\overline{OA'}$ puis $\gamma$ en fonction de $\overline{OA}$, et on étudie les signes.

  $\dfrac{1}{\overline{OA'}} = \dfrac{\overline{OA} + f'}{f'\,\overline{OA}}$, donc $\overline{OA'} = \dfrac{f'\,\overline{OA}}{f' + \overline{OA}}$ et $\gamma = \dfrac{\overline{OA'}}{\overline{OA}} = \dfrac{f'}{f' + \overline{OA}}$.

  Si $-f' < \overline{OA} < 0$, alors $0 < f' + \overline{OA} < f'$ : donc $\gamma > 1$ (image droite et plus grande), et $\overline{OA'} = \gamma\,\overline{OA} < 0$ (image virtuelle).

  > **3. Démarche.** On applique les formules de la question 2.

  | $\overline{OA}$ (cm) | $-4,5$ | $-4,0$ | $-3,0$ | $-2,5$ |
  | --- | --- | --- | --- | --- |
  | $\overline{OA'}$ (cm) | $-45$ | $-20$ | $-7,5$ | $-5,0$ |
  | $\gamma$ | $10$ | $5,0$ | $2,5$ | $2,0$ |

  Plus la lettre est proche du foyer, plus l’image est grande… mais aussi plus elle est loin.

  > **4. Démarche.** Le rayon issu de $B$ qui passe par $O$ n’est pas dévié ; il passe aussi par $B'$. L’œil en $O$ voit donc $B'$ dans la même direction que $B$.

  Le rayon $BO$ n’est pas dévié ; son prolongement passe par $B'$ (puisque tous les rayons issus de $B$ semblent venir de $B'$). Depuis $O$, l’œil voit $B'$ dans la direction $OB$ : l’angle $\alpha'$ sous lequel il voit l’image est celui sous lequel on verrait l’objet depuis $O$. Dans le triangle $OAB$, rectangle en $A$ : $\tan\alpha' = \dfrac{AB}{\lvert\overline{OA}\rvert}$.

  > **5. Démarche.** On regarde comment $\dfrac{AB}{\lvert\overline{OA}\rvert}$ varie, puis la contrainte de netteté.

  $\tan\alpha'$ augmente quand $\lvert\overline{OA}\rvert$ diminue : plus la lettre est proche de la loupe (et donc de l’œil), plus elle est vue sous un grand angle, même si son image est plus petite (tableau). Mais l’image doit rester entre $25$ cm et l’infini pour être vue nettement : $\lvert\overline{OA'}\rvert \geq 25$ cm. On ne peut donc pas approcher indéfiniment.

  > **6. Démarche.** On impose $\overline{OA'} = -25$ cm dans la relation de conjugaison, puis on calcule $\tan\alpha'$.

  $$
  \frac{1}{\overline{OA}} = \frac{1}{\overline{OA'}} - \frac{1}{f'} = -\frac{1}{25} - \frac{1}{5,0} = -\frac{6}{25} \iff \overline{OA} \approx -4,17\ \text{cm}.
  $$

  $\tan\alpha' = \dfrac{0,10}{4,17} \approx 0,024$, soit $\alpha' \approx 1,4°$.

  > **7. Démarche.** À l’œil nu, l’angle est $\tan\alpha = \dfrac{AB}{25\ \text{cm}}$ ; on fait le rapport.

  $\tan\alpha = \dfrac{0,10}{25} = 4,0 \times 10^{-3}$, et $\dfrac{\tan\alpha'}{\tan\alpha} = \dfrac{25}{4,17} = 6,0$. La loupe permet de voir la lettre sous un angle $6$ fois plus grand.

  > **8. Démarche.** Avec la lettre au foyer, $\lvert\overline{OA}\rvert = f'$ ; on fait le rapport, puis on exprime $f'$ avec la vergence.

  $\tan\alpha' = \dfrac{AB}{f'}$, donc $\dfrac{\tan\alpha'}{\tan\alpha} = \dfrac{AB}{f'} \times \dfrac{0,25}{AB} = \dfrac{0,25}{f'}$ ($f'$ en mètres). Avec $C = \dfrac{1}{f'}$ : $\dfrac{0,25}{f'} = \dfrac{C}{4}$. Ici $C = \dfrac{1}{0,050} = 20$ δ, et le grossissement commercial vaut $5$ : un peu moins qu’au punctum proximum ($6$), mais l’œil observe sans accommoder, donc sans fatigue.

  **À retenir.** Un objet placé entre le foyer objet et une lentille convergente donne une image virtuelle, droite et agrandie : c’est le principe de la loupe. Pour l’œil, c’est l’angle sous lequel il voit l’objet qui compte ; la loupe permet d’approcher l’objet plus près que le punctum proximum tout en le voyant net.
---
