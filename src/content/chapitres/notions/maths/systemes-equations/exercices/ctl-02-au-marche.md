---
titre: Au marché
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - systemes-equations
ordre: 2

enonce: |
  Un marchand vend des pommes, des poires et du raisin, à des prix au kilogramme notés $x$, $y$ et $z$ (en euros). Trois clients achètent :

  | | Pommes | Poires | Raisin | Prix payé |
  | --- | --- | --- | --- | --- |
  | Client 1 | $2$ kg | $1$ kg | $1$ kg | $11$ € |
  | Client 2 | $1$ kg | $2$ kg | $1$ kg | $12$ € |
  | Client 3 | $1$ kg | $1$ kg | $2$ kg | $13$ € |

  1. Écrire le système vérifié par $x$, $y$ et $z$.
  2. En additionnant les trois équations, calculer $x + y + z$. En déduire les trois prix.
  3. Retrouver ce résultat par la méthode du pivot de Gauss.
  4. Un quatrième client achète $3$ kg de pommes et $2$ kg de raisin. Combien paie-t-il ?
  5. On suppose maintenant qu’on ne connaît que les achats des clients 1 et 2.
     - **a.** Montrer que les solutions du système formé par les deux premières équations sont les triplets $(t\,;\,t + 1\,;\,10 - 3t)$, où $t$ est un réel.
     - **b.** Les prix étant strictement positifs, quelles valeurs peut prendre le prix des pommes ?
     - **c.** Le marchand affirme que le kilogramme de poires coûte $4,50$ €. Est-ce compatible avec les achats des clients 1 et 2 ? Et avec ceux du client 3 ?

indices:
  - |
    En additionnant, chaque prix apparaît $4$ fois : $4(x + y + z) = 36$. Ensuite, chaque équation s’écrit $(x + y + z) + \text{un prix} = \text{prix payé}$.
  - |
    Question 5 : $L_1 - L_2$ donne $x - y = -1$. Pose $x = t$, puis exprime $y$ et $z$ en fonction de $t$. Un prix strictement positif impose une inégalité sur $t$.

correction: |
  > **1. Démarche.** Chaque client donne une équation : quantités fois prix, égale au prix payé.

  $$
  \begin{cases} 2x + y + z = 11 \\ x + 2y + z = 12 \\ x + y + 2z = 13 \end{cases}
  $$

  > **2. Démarche.** Le système est symétrique : la somme des trois équations fait apparaître $x + y + z$.

  En additionnant : $4x + 4y + 4z = 36$, donc $x + y + z = 9$. Alors $L_1$ s’écrit $(x + y + z) + x = 11$, donc $x = 2$ ; de même $y = 12 - 9 = 3$ et $z = 13 - 9 = 4$. Les pommes coûtent $2$ €/kg, les poires $3$ €/kg et le raisin $4$ €/kg.

  > **3. Démarche.** On prend comme pivot l’équation où $x$ a pour coefficient $1$ : on échange $L_1$ et $L_2$.

  $$
  \begin{cases} x + 2y + z = 12 \\ 2x + y + z = 11 \\ x + y + 2z = 13 \end{cases} \iff \begin{cases} x + 2y + z = 12 \\ -3y - z = -13 \\ -y + z = 1 \end{cases} \iff \begin{cases} x + 2y + z = 12 \\ -3y - z = -13 \\ 4z = 16 \end{cases}
  $$

  avec d’abord $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$, puis $L_3 \leftarrow 3L_3 - L_2$. On remonte : $z = 4$, $3y = 13 - 4$ donc $y = 3$, et $x = 12 - 6 - 4 = 2$.

  > **4. Démarche.** On utilise les prix trouvés.

  $3 \times 2 + 2 \times 4 = 14$ : le quatrième client paie $14$ €.

  > **5.a. Démarche.** Avec deux équations pour trois inconnues, on exprime deux inconnues en fonction de la troisième, prise comme paramètre.

  $L_1 - L_2$ donne $x - y = -1$, soit $y = x + 1$. Avec $x = t$ : $y = t + 1$, puis $L_1$ donne $z = 11 - 2t - (t + 1) = 10 - 3t$. Réciproquement, ces triplets vérifient les deux équations : $2t + t + 1 + 10 - 3t = 11$ et $t + 2t + 2 + 10 - 3t = 12$.

  > **5.b. Démarche.** Chacun des trois prix doit être strictement positif.

  $t > 0$, $t + 1 > 0$ et $10 - 3t > 0$ donnent $0 < t < \dfrac{10}{3}$ : le prix des pommes est compris strictement entre $0$ et environ $3,33$ €.

  > **5.c. Démarche.** On cherche $t$ tel que $y = 4,5$, puis on teste l’équation du client 3.

  $t + 1 = 4,5$ donne $t = 3,5$, et alors $z = 10 - 10,5 = -0,5 < 0$ : impossible, car un prix est positif. L’affirmation n’est donc pas compatible avec les achats des clients 1 et 2 (et a fortiori pas avec ceux des trois clients, qui imposent $y = 3$).

  **À retenir.** Avec moins d’équations que d’inconnues, il y a en général une infinité de solutions, qu’on décrit avec un paramètre. Les contraintes du contexte (prix positifs) peuvent ensuite restreindre ce paramètre.
---
