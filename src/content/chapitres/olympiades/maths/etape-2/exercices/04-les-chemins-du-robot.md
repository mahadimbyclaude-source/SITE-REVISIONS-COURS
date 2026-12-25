---
titre: Les chemins du robot
type: olympiade
theme: Dénombrement
difficulte: Moyen
duree_estimee: 20
ordre: 4
enonce: |
  Un robot se déplace sur un quadrillage. Il part du point $A(0\,;\,0)$ et ne peut faire que deux mouvements : avancer d’une unité vers la **droite**, ou monter d’une unité vers le **haut**.

  1. Combien de chemins différents mènent au point $(2\,;\,2)$ ? Les dessiner tous.
  2. Expliquer pourquoi le nombre de chemins qui mènent à un point est la somme de deux autres nombres de chemins. En déduire le nombre de chemins de $A$ au point $B(4\,;\,3)$.
  3. Combien de ces chemins passent par le point $C(2\,;\,1)$ ?
  4. Le point $C$ est maintenant interdit. Combien de chemins mènent de $A$ à $B$ ?
indices:
  - |
    Piste générale : juste avant d’arriver en un point, le robot se trouve soit à sa gauche, soit en dessous. Écris sur chaque point du quadrillage le nombre de chemins qui y mènent.
  - |
    Plus précis : pour la question 3, un chemin qui passe par $C$ est formé d’un chemin de $A$ à $C$, suivi d’un chemin de $C$ à $B$. Compte les deux morceaux séparément, puis multiplie.
correction: |
  > **1. Démarche.** On note D un mouvement vers la droite et H un mouvement vers le haut. Il faut deux D et deux H.

  Les chemins sont DDHH, DHDH, DHHD, HDDH, HDHD et HHDD.

  **Conclusion.** Il y a $6$ chemins.

  > **2. Démarche.** On regarde le **dernier** mouvement du robot. On remplit ensuite le quadrillage de proche en proche.

  **Étape 1 : la règle.** Pour arriver au point $(x\,;\,y)$, le robot vient soit de $(x - 1\,;\,y)$, soit de $(x\,;\,y - 1)$. Un même chemin ne peut pas venir des deux à la fois. Le nombre de chemins qui mènent à un point est donc la somme des nombres écrits à sa gauche et en dessous.

  **Étape 2 : les bords.** Sur la ligne du bas et sur la colonne de gauche, il n’y a qu’un seul chemin : tout droit.

  **Étape 3 : le tableau.** On écrit la ligne $y = 0$ en premier, et chaque nombre est la somme de celui de gauche et de celui de la ligne précédente :

  | | $x = 0$ | $x = 1$ | $x = 2$ | $x = 3$ | $x = 4$ |
  | --- | --- | --- | --- | --- | --- |
  | $y = 0$ | $1$ | $1$ | $1$ | $1$ | $1$ |
  | $y = 1$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | $y = 2$ | $1$ | $3$ | $6$ | $10$ | $15$ |
  | $y = 3$ | $1$ | $4$ | $10$ | $20$ | $35$ |

  **Conclusion.** Il y a $35$ chemins de $A$ à $B$.

  > **3. Démarche.** On coupe le chemin en deux morceaux au point $C$, puis on multiplie les nombres de possibilités.

  **Étape 1 : de $A$ à $C$.** Le tableau donne $3$ chemins jusqu’au point $(2\,;\,1)$.

  **Étape 2 : de $C$ à $B$.** Il faut encore deux mouvements à droite et deux vers le haut. C’est la situation de la question 1 : $6$ chemins.

  **Étape 3 : on combine.** Chacun des $3$ débuts peut être suivi de chacune des $6$ fins : $3 \times 6 = 18$.

  **Conclusion.** $18$ chemins passent par $C$.

  > **4. Démarche.** On retire du total les chemins qui passent par le point interdit.

  $$
  35 - 18 = 17
  $$

  **Conclusion.** Il reste $17$ chemins.

  **À retenir.** Deux réflexes pour compter : regarder la **dernière étape** pour obtenir une addition, et couper en deux morceaux indépendants pour obtenir une **multiplication**. Pour compter ce qui évite quelque chose, on compte tout, puis on retire.
---
