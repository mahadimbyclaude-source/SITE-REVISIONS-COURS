---
titre: Les poignées de main
type: olympiade
theme: Dénombrement
difficulte: Facile
duree_estimee: 10
ordre: 1
enonce: |
  Au début d’une réunion, chaque personne serre la main de toutes les autres, une seule fois.

  1. Combien y a-t-il de poignées de main avec $4$ personnes ? On pourra faire un dessin.
  2. Combien y en a-t-il avec $8$ personnes ?
  3. Trouver une formule qui donne le nombre de poignées de main avec $n$ personnes.
  4. On a compté $45$ poignées de main. Combien y avait-il de personnes ?
indices:
  - |
    Piste générale : place un point par personne et trace un trait par poignée de main. Combien de traits partent de chaque point ?
  - |
    Plus précis : avec $8$ personnes, chacune serre $7$ mains. Mais si tu comptes $8 \times 7$, chaque poignée de main est comptée combien de fois ?
correction: |
  > **1. Démarche.** On dessine quatre points A, B, C, D, et on trace un trait pour chaque poignée de main, dans un ordre logique.

  Les poignées de main sont AB, AC, AD, puis BC, BD, puis CD.

  **Conclusion.** Avec $4$ personnes, il y a $6$ poignées de main.

  > **2. Démarche.** On compte les mains serrées par chaque personne, puis on corrige, car chaque poignée est comptée deux fois.

  **Étape 1 : ce que fait chaque personne.** Chacune des $8$ personnes serre la main des $7$ autres. Cela donne $8 \times 7 = 56$.

  **Étape 2 : la correction.** La poignée de main entre A et B a été comptée une fois pour A et une fois pour B. Chaque poignée est donc comptée **deux fois** : il faut diviser par $2$.

  $$
  \frac{8 \times 7}{2} = 28
  $$

  **Conclusion.** Avec $8$ personnes, il y a $28$ poignées de main.

  > **3. Démarche.** On refait exactement le même raisonnement avec $n$ à la place de $8$.

  Chacune des $n$ personnes serre $n - 1$ mains, et chaque poignée est comptée deux fois.

  **Conclusion.** Avec $n$ personnes, il y a $\dfrac{n(n - 1)}{2}$ poignées de main.

  *Vérification :* pour $n = 4$, on trouve $\dfrac{4 \times 3}{2} = 6$, comme à la question 1.

  > **4. Démarche.** On cherche $n$ tel que la formule donne $45$. Il suffit de trouver deux entiers consécutifs dont on connaît le produit.

  **Étape 1 : simplifier la condition.** On veut $\dfrac{n(n - 1)}{2} = 45$, donc $n(n - 1) = 90$.

  **Étape 2 : chercher.** On a $10 \times 9 = 90$, donc $n = 10$ convient. Quand il y a plus de personnes, il y a plus de poignées de main : c’est la seule solution.

  **Conclusion.** Il y avait $10$ personnes.

  **À retenir.** Compter « deux fois » n’est pas grave si l’on sait que **tout** est compté deux fois : on divise par $2$ à la fin. Cette idée sert aussi pour les diagonales d’un polygone, les matchs d’un tournoi ou les traits entre des points.
---
