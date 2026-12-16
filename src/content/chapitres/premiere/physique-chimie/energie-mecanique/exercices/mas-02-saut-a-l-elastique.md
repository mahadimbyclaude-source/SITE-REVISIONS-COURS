---
titre: Le saut à l’élastique
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - energie-mecanique
  - Second degré (spé maths)
ordre: 2
enonce: |
  Un sauteur de masse $m = 70$ kg s’élance sans vitesse initiale d’un pont, attaché à un élastique de longueur à vide $L = 20$ m. Tant que l’élastique n’est pas tendu, le sauteur est en chute libre. Ensuite, l’élastique s’allonge de $x$ et emmagasine une énergie potentielle élastique $E_\mathrm{pe} = \dfrac{1}{2}\,k\,x^2$, avec $k = 200$ N·m⁻¹ ; il exerce sur le sauteur une force de valeur $k\,x$, dirigée vers le haut.

  Données : $g = 9,8$ N·kg⁻¹. On néglige les frottements, et on admet que l’énergie mécanique du sauteur, en tenant compte de $E_\mathrm{pe}$, se conserve : $E_\mathrm{m} = E_\mathrm{c} + E_\mathrm{pp} + E_\mathrm{pe}$. On mesure les altitudes $z$ vers le haut, avec $z = 0$ au niveau du pont.

  **Partie A. La chute libre**

  1. Calculer la vitesse du sauteur au moment où l’élastique commence à se tendre.

  **Partie B. Le point le plus bas**

  2. Le sauteur est descendu de $L + x$ sous le pont. Écrire son énergie mécanique au point le plus bas, où sa vitesse s’annule.
  3. Montrer que l’allongement maximal $x$ vérifie l’équation $\dfrac{1}{2}\,k\,x^2 - m\,g\,x - m\,g\,L = 0$.
  4. Résoudre cette équation et en déduire la hauteur totale de chute. Le pont domine une rivière de $45$ m : le saut est-il sans danger ?
  5. Calculer la force exercée par l’élastique au point le plus bas, et la comparer au poids du sauteur.

  **Partie C. La vitesse maximale**

  6. Montrer que, tant que $k\,x < m\,g$, la vitesse du sauteur continue d’augmenter, même si l’élastique est tendu. En déduire l’allongement $x_\text{e}$ pour lequel la vitesse est maximale.
  7. Calculer cette vitesse maximale. Comparer à la vitesse trouvée à la question 1.

  **Partie D. Un sauteur plus lourd**

  8. Un sauteur de $100$ kg utilise le même élastique. Calculer la hauteur totale de sa chute. Pourquoi faut-il adapter l’élastique à la masse du sauteur ?
indices:
  - |
    Piste générale : au départ, $E_\mathrm{m} = 0$ (vitesse nulle, $z = 0$, élastique détendu). Au point le plus bas, $z = -(L + x)$, la vitesse est nulle et $E_\mathrm{pe} = \dfrac{1}{2}\,k\,x^2$. Pour la vitesse maximale : la vitesse augmente tant que la somme des forces est dirigée vers le bas.
  - |
    Plus précis : l’équation s’écrit $100\,x^2 - 686\,x - 13\,720 = 0$ ; son discriminant vaut $\Delta = 686^2 + 4 \times 100 \times 13\,720$. Vitesse maximale pour $x_\text{e} = \dfrac{m\,g}{k} = 3,43$ m, avec $\dfrac{1}{2}\,m\,v^2 = m\,g\,(L + x_\text{e}) - \dfrac{1}{2}\,k\,x_\text{e}^2$.
correction: |
  > **1. Démarche.** Conservation de l’énergie mécanique pendant la chute libre, sur une hauteur $L$.

  $\dfrac{1}{2}\,m\,v^2 = m\,g\,L$, donc $v = \sqrt{2g\,L} = \sqrt{2 \times 9,8 \times 20} \approx 19,8$ m·s⁻¹, soit environ $71$ km·h⁻¹.

  > **2. Démarche.** Au point le plus bas : $E_\mathrm{c} = 0$, $z = -(L + x)$, élastique allongé de $x$.

  $E_\mathrm{m}(\text{bas}) = 0 - m\,g\,(L + x) + \dfrac{1}{2}\,k\,x^2$.

  > **3. Démarche.** Au départ, $E_\mathrm{m} = 0$ ; on égale.

  $$
  -m\,g\,(L + x) + \frac{1}{2}\,k\,x^2 = 0 \iff \frac{1}{2}\,k\,x^2 - m\,g\,x - m\,g\,L = 0.
  $$

  > **4. Démarche.** Équation du second degré $a\,x^2 + b\,x + c = 0$ avec $a = 100$, $b = -686$, $c = -13\,720$ ; on garde la racine positive.

  $$
  \Delta = 686^2 + 4 \times 100 \times 13\,720 = 470\,596 + 5\,488\,000 = 5\,958\,596, \qquad \sqrt{\Delta} \approx 2\,441.
  $$

  $x = \dfrac{686 + 2\,441}{200} \approx 15,6$ m (l’autre racine est négative). La hauteur totale de chute vaut $L + x \approx 35,6$ m : le sauteur s’arrête à environ $9$ m au-dessus de la rivière. Le saut est sans danger, avec une marge raisonnable.

  > **5. Démarche.** $F = k\,x$ au point le plus bas ; poids $m\,g$.

  $F = 200 \times 15,6 \approx 3,1 \times 10^{3}$ N, et $m\,g = 686$ N : la force de l’élastique vaut environ $4,6$ fois le poids. Au point le plus bas, le sauteur subit une forte décélération : $\dfrac{\Delta v}{\Delta t} \approx \dfrac{3\,127 - 686}{70} \approx 35$ m·s⁻², vers le haut.

  > **6. Démarche.** La somme des forces est $m\,g - k\,x$ vers le bas ; tant qu’elle est positive, $\Delta\vec{v}$ est dirigé vers le bas, dans le sens du mouvement.

  Pendant la descente, la somme des forces vaut $m\,g - k\,x$, orientée vers le bas. Tant que $k\,x < m\,g$, elle est dans le sens du mouvement : la vitesse augmente encore. Elle commence à diminuer quand $k\,x > m\,g$. La vitesse est donc maximale pour $k\,x_\text{e} = m\,g$, soit $x_\text{e} = \dfrac{70 \times 9,8}{200} = 3,43$ m.

  > **7. Démarche.** Conservation de l’énergie entre le départ et le point où $x = x_\text{e}$.

  $$
  \frac{1}{2}\,m\,v_\text{max}^2 = m\,g\,(L + x_\text{e}) - \frac{1}{2}\,k\,x_\text{e}^2 \iff v_\text{max}^2 = 2 \times 9,8 \times 23,43 - \frac{200 \times 3,43^2}{70} \approx 459 - 34 = 425.
  $$

  $v_\text{max} \approx 20,6$ m·s⁻¹, un peu plus que les $19,8$ m·s⁻¹ de la question 1 : la vitesse continue d’augmenter un peu après que l’élastique s’est tendu.

  > **8. Démarche.** Même équation avec $m = 100$ kg : $100\,x^2 - 980\,x - 19\,600 = 0$.

  $\Delta = 980^2 + 4 \times 100 \times 19\,600 = 8\,800\,400$, $\sqrt{\Delta} \approx 2\,967$, d’où $x \approx \dfrac{980 + 2\,967}{200} \approx 19,7$ m. Hauteur de chute : $39,7$ m, à environ $5$ m de la rivière seulement. La marge de sécurité est trop faible (et la moindre erreur sur $k$ ou $L$ serait dramatique) : il faut un élastique plus raide ou plus court pour un sauteur plus lourd.

  **À retenir.** La conservation de l’énergie mécanique, étendue à l’énergie potentielle élastique, donne directement le point le plus bas, sans étudier le mouvement en détail. La vitesse est maximale là où la somme des forces s’annule, et pas au moment où l’élastique commence à se tendre.
---
