---
titre: De quelle hauteur lâcher la bille pour réussir le looping ?
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - energie-mecanique
  - mouvement-et-forces
ordre: 1
enonce: |
  Une bille de masse $m = 50$ g est lâchée sans vitesse initiale d’une hauteur $h$ sur un rail. En bas, le rail forme une boucle circulaire verticale de rayon $R = 0,20$ m, dont le point le plus bas est à l’altitude $z = 0$ et le point le plus haut à l’altitude $z = 2R$.

  Données : $g = 9,8$ N·kg⁻¹. On admet que la bille reste en contact avec le rail au sommet de la boucle si et seulement si sa vitesse en ce point vérifie $v^2 \geq g\,R$. On choisit l’origine des énergies potentielles de pesanteur en $z = 0$.

  **Partie A. Sans frottement**

  1. Exprimer l’énergie mécanique de la bille au départ, en fonction de $m$, $g$ et $h$.
  2. Les frottements sont négligés, et la réaction du rail est toujours perpendiculaire au mouvement. Pourquoi l’énergie mécanique se conserve-t-elle ?
  3. Exprimer la vitesse de la bille au bas de la boucle, puis au sommet de la boucle, en fonction de $g$, $h$ et $R$.
  4. Montrer que la bille fait le tour complet de la boucle si et seulement si $h \geq \dfrac{5}{2}\,R$. Calculer la hauteur minimale.
  5. On lâche la bille de $h = 0,60$ m. Calculer sa vitesse au bas de la boucle et au sommet, et vérifier que la condition de contact est satisfaite.
  6. La hauteur minimale dépend-elle de la masse de la bille ? Commenter.

  **Partie B. Avec frottements**

  7. En réalité, entre le départ et le sommet de la boucle, les frottements effectuent un travail $W(\vec{f}) = -0,050$ J. Que devient l’énergie mécanique ? Déterminer la nouvelle hauteur minimale de lâcher.
  8. Pour une bille deux fois plus lourde, avec un travail des frottements doublé lui aussi, la hauteur minimale change-t-elle ?
indices:
  - |
    Piste générale : $E_\mathrm{m} = E_\mathrm{c} + E_\mathrm{pp}$, avec $E_\mathrm{pp} = m\,g\,z$. Une force perpendiculaire au mouvement ne travaille pas. Au sommet de la boucle, $z = 2R$.
  - |
    Plus précis : au sommet, $\dfrac{1}{2}\,m\,v^2 + m\,g \times 2R = m\,g\,h$, d’où $v^2 = 2g\,(h - 2R)$. La condition $2g\,(h - 2R) \geq g\,R$ donne $h \geq \dfrac{5}{2}\,R = 0,50$ m. Avec frottements : $E_\mathrm{m}(\text{sommet}) = m\,g\,h + W(\vec{f})$.
correction: |
  > **1. Démarche.** Au départ, la vitesse est nulle : seule compte l’énergie potentielle.

  $E_\mathrm{m}(\text{départ}) = E_\mathrm{c} + E_\mathrm{pp} = 0 + m\,g\,h = m\,g\,h$.

  > **2. Démarche.** On cherche les forces qui travaillent, autres que le poids.

  Les forces sont le poids et la réaction du rail. La réaction est perpendiculaire au mouvement : son travail est nul. Sans frottement, seul le poids travaille, et l’énergie mécanique se conserve : $\Delta E_\mathrm{m} = W(\vec{f}) = 0$.

  > **3. Démarche.** Conservation de l’énergie mécanique entre le départ et chaque point.

  Au bas de la boucle ($z = 0$) : $\dfrac{1}{2}\,m\,v_\text{bas}^2 = m\,g\,h$, donc $v_\text{bas} = \sqrt{2g\,h}$.

  Au sommet ($z = 2R$) : $\dfrac{1}{2}\,m\,v_\text{haut}^2 + m\,g \times 2R = m\,g\,h$, donc $v_\text{haut} = \sqrt{2g\,(h - 2R)}$.

  > **4. Démarche.** On écrit la condition de contact au sommet avec l’expression de $v_\text{haut}^2$.

  $$
  v_\text{haut}^2 \geq g\,R \iff 2g\,(h - 2R) \geq g\,R \iff h - 2R \geq \frac{R}{2} \iff h \geq \frac{5}{2}\,R.
  $$

  Hauteur minimale : $h_\text{min} = \dfrac{5}{2} \times 0,20 = 0,50$ m. Il ne suffit pas de lâcher la bille au-dessus du sommet de la boucle ($0,40$ m) : elle doit garder une vitesse suffisante en haut.

  > **5. Démarche.** On applique les formules de la question 3 avec $h = 0,60$ m.

  $v_\text{bas} = \sqrt{2 \times 9,8 \times 0,60} \approx 3,4$ m·s⁻¹ ; $v_\text{haut} = \sqrt{2 \times 9,8 \times (0,60 - 0,40)} \approx 2,0$ m·s⁻¹. Au sommet, $v^2 \approx 3,9$ m²·s⁻² et $g\,R \approx 2,0$ m²·s⁻² : la condition est satisfaite, la bille fait le tour.

  > **6. Démarche.** On regarde si $m$ apparaît dans le résultat.

  La masse s’est simplifiée : $h_\text{min} = \dfrac{5}{2}\,R$ ne dépend que du rayon de la boucle. Sans frottement, une bille légère et une bille lourde se comportent de la même façon, comme des objets en chute libre.

  > **7. Démarche.** Avec frottements, $E_\mathrm{m}(\text{sommet}) = E_\mathrm{m}(\text{départ}) + W(\vec{f})$ ; on réécrit la condition au sommet.

  L’énergie mécanique diminue de $0,050$ J : elle est dissipée sous forme thermique. Au sommet :

  $$
  \frac{1}{2}\,m\,v_\text{haut}^2 + 2\,m\,g\,R = m\,g\,h + W(\vec{f}).
  $$

  La condition $v_\text{haut}^2 \geq g\,R$ devient $m\,g\,h + W(\vec{f}) \geq \dfrac{5}{2}\,m\,g\,R$, soit

  $$
  h \geq \frac{5}{2}\,R - \frac{W(\vec{f})}{m\,g} = 0,50 + \frac{0,050}{0,050 \times 9,8} \approx 0,50 + 0,10 = 0,60\ \text{m}.
  $$

  La hauteur de $0,60$ m de la question 5 suffit tout juste.

  > **8. Démarche.** On remplace $m$ par $2m$ et $W(\vec{f})$ par $2W(\vec{f})$ dans la formule.

  $h_\text{min} = \dfrac{5}{2}\,R - \dfrac{2W(\vec{f})}{2m\,g} = \dfrac{5}{2}\,R - \dfrac{W(\vec{f})}{m\,g}$ : la hauteur minimale est inchangée. Ce qui compte n’est pas le travail des frottements, mais ce travail **rapporté au poids** de la bille. Si le travail des frottements ne doublait pas (par exemple si l’essentiel venait de la résistance de l’air, qui dépend surtout de la taille), la bille lourde aurait besoin d’une hauteur plus faible.

  **À retenir.** Sans frottement, l’énergie mécanique se conserve et permet de relier vitesse et altitude en tout point d’une trajectoire, quelle que soit sa forme. Avec frottements, $\Delta E_\mathrm{m} = W(\vec{f}) < 0$ : il faut partir de plus haut pour compenser l’énergie dissipée.
---
