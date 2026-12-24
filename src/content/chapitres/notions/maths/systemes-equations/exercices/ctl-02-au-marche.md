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

  Pour chaque client, le prix payé est la somme des « quantité fois prix au kilogramme » :

  $$
  \begin{cases} 2x + y + z = 11 \\ x + 2y + z = 12 \\ x + y + 2z = 13 \end{cases}
  $$

  > **2. Démarche.** Le système est symétrique : la somme des trois équations fait apparaître $x + y + z$.

  **Étape 1 : somme des trois équations.**

  $$
  \begin{aligned}
  4x + 4y + 4z &= 11 + 12 + 13 \\
  4(x + y + z) &= 36 \\
  x + y + z &= 9
  \end{aligned}
  $$

  **Étape 2 : prix.** Chaque équation contient $x + y + z$, plus une inconnue :

  - $L_1$ : $(x + y + z) + x = 11$, donc $x = 11 - 9 = 2$ ;
  - $L_2$ : $(x + y + z) + y = 12$, donc $y = 12 - 9 = 3$ ;
  - $L_3$ : $(x + y + z) + z = 13$, donc $z = 13 - 9 = 4$.

  **Conclusion.** Les pommes coûtent $2$ €/kg, les poires $3$ €/kg et le raisin $4$ €/kg.

  *Vérification :* $4 + 3 + 4 = 11$, $2 + 6 + 4 = 12$ et $2 + 3 + 8 = 13$.

  > **3. Démarche.** On prend comme pivot l’équation où $x$ a pour coefficient $1$ : on échange $L_1$ et $L_2$.

  **Étape 1 : choisir le pivot.** On échange $L_1$ et $L_2$, pour que $x$ ait le coefficient $1$ dans la première équation :

  $$
  \begin{cases} x + 2y + z = 12 \\ 2x + y + z = 11 \\ x + y + 2z = 13 \end{cases}
  $$

  **Étape 2 : éliminer $x$.** On fait $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$ :

  $$
  \iff
  \begin{cases} x + 2y + z = 12 \\ -3y - z = -13 \\ -y + z = 1 \end{cases}
  $$

  **Étape 3 : éliminer $y$.** On fait $L_3 \leftarrow 3L_3 - L_2$ : $(-3y + 3z) - (-3y - z) = 3 + 13$, soit $4z = 16$ :

  $$
  \iff
  \begin{cases} x + 2y + z = 12 \\ -3y - z = -13 \\ 4z = 16 \end{cases}
  $$

  **Étape 4 : remonter.** $z = 4$, puis $3y = 13 - 4 = 9$ donc $y = 3$, puis $x = 12 - 6 - 4 = 2$ :

  $$
  \iff
  \begin{cases} x = 2 \\ y = 3 \\ z = 4 \end{cases}
  $$

  **Conclusion.** On retrouve les prix de la question 2.

  > **4. Démarche.** On utilise les prix trouvés.

  On multiplie chaque quantité par le prix au kilogramme :

  $$
  3 \times 2 + 2 \times 4 = 6 + 8 = 14.
  $$

  **Conclusion.** Le quatrième client paie $14$ €.

  > **5.a. Démarche.** Avec deux équations pour trois inconnues, on exprime deux inconnues en fonction de la troisième, prise comme paramètre.

  **Étape 1 : résolution.** On remplace $L_2$ par $L_2 - L_1$ : $-x + y = 1$. On exprime ensuite $y$ et $z$ en fonction de $x$ :

  $$
  \begin{aligned}
  &\ \begin{cases} 2x + y + z = 11 \\ x + 2y + z = 12 \end{cases} \\
  \iff&\ \begin{cases} 2x + y + z = 11 \\ y = x + 1 \end{cases} \\
  \iff&\ \begin{cases} z = 11 - 2x - (x + 1) \\ y = x + 1 \end{cases} \\
  \iff&\ \begin{cases} z = 10 - 3x \\ y = x + 1 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : paramètre.** $x$ peut prendre n’importe quelle valeur. On la note $t$.

  **Conclusion.** Les solutions sont les triplets $(t\,;\,t + 1\,;\,10 - 3t)$, avec $t \in \R$.

  *Vérification :* $2t + (t + 1) + (10 - 3t) = 11$ et $t + 2(t + 1) + (10 - 3t) = 12$.

  > **5.b. Démarche.** Chacun des trois prix doit être strictement positif.

  Le prix des pommes est $t$. Les trois prix sont strictement positifs :

  $$
  \begin{aligned}
  & \begin{cases} t > 0 \\ t + 1 > 0 \\ 10 - 3t > 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} t > 0 \\ t > -1 \\ t < \dfrac{10}{3} \end{cases} \\[6pt]
  \iff\ & 0 < t < \frac{10}{3}.
  \end{aligned}
  $$

  **Conclusion.** Le prix du kilogramme de pommes est strictement compris entre $0$ € et $\dfrac{10}{3} \approx 3{,}33$ €.

  > **5.c. Démarche.** On cherche $t$ tel que $y = 4{,}5$, puis on teste l’équation du client 3.

  **Étape 1 : clients 1 et 2.** Le prix des poires est $t + 1$. Avec $t + 1 = 4{,}5$, on obtient $t = 3{,}5$, puis :

  $$
  \begin{aligned}
  z &= 10 - 3 \times 3{,}5 \\
  &= 10 - 10{,}5 \\
  &= -0{,}5.
  \end{aligned}
  $$

  Le prix du raisin serait négatif : c’est impossible.

  **Étape 2 : client 3.** Avec les trois clients, la question 2 montre que le prix des poires est $3$ €, et non $4{,}50$ €.

  **Conclusion.** L’affirmation du marchand n’est compatible ni avec les achats des clients 1 et 2, ni avec ceux des trois clients.

  **À retenir.** Avec moins d’équations que d’inconnues, il y a en général une infinité de solutions, qu’on décrit avec un paramètre. Les contraintes du contexte (prix positifs) peuvent ensuite restreindre ce paramètre.
---
