---
titre: Le dernier chiffre d’un nombre géant
type: olympiade
theme: Arithmétique
difficulte: Facile
duree_estimee: 15
ordre: 2
enonce: |
  Le nombre $7^{2027}$ s’écrit avec plus de $1\,700$ chiffres : aucune calculatrice ordinaire ne peut les afficher. On veut pourtant connaître son **dernier** chiffre.

  1. Calculer le dernier chiffre de $7^1$, $7^2$, $7^3$, $7^4$, $7^5$ et $7^6$. Que remarque-t-on ?
  2. Expliquer pourquoi cette régularité continue toujours.
  3. Quel est le dernier chiffre de $7^{2027}$ ?
  4. Montrer que $3^{2027} + 7^{2027}$ est un multiple de $10$.
indices:
  - |
    Piste générale : pour connaître le dernier chiffre d’un produit, il suffit de multiplier les derniers chiffres. Pas besoin de calculer $7^4$ en entier.
  - |
    Plus précis : les derniers chiffres se répètent par paquets de $4$. Cherche combien il y a de paquets complets de $4$ dans $2\,027$, et combien il reste.
correction: |
  > **1. Démarche.** On multiplie par $7$ à chaque étape, en ne gardant que le dernier chiffre.

  - $7^1$ se termine par $7$.
  - $7 \times 7 = 49$ : $7^2$ se termine par $9$.
  - $9 \times 7 = 63$ : $7^3$ se termine par $3$.
  - $3 \times 7 = 21$ : $7^4$ se termine par $1$.
  - $1 \times 7 = 7$ : $7^5$ se termine par $7$.
  - $7 \times 7 = 49$ : $7^6$ se termine par $9$.

  **Conclusion.** On retrouve $7$, puis $9$ : les derniers chiffres semblent se répéter par paquets de $4$, dans l’ordre $7$, $9$, $3$, $1$.

  > **2. Démarche.** On explique pourquoi le dernier chiffre d’une puissance ne dépend que du dernier chiffre de la précédente.

  **Étape 1 : le rôle du dernier chiffre.** Quand on pose une multiplication par $7$, le chiffre des unités du résultat dépend seulement du chiffre des unités du nombre de départ. Donc le même dernier chiffre donne toujours le même dernier chiffre suivant.

  **Étape 2 : la boucle.** Après $7$ vient $9$, après $9$ vient $3$, après $3$ vient $1$, et après $1$ vient $7$. On est revenu au point de départ : la suite recommence à l’identique.

  **Conclusion.** Les derniers chiffres se répètent toujours, par paquets de $4$.

  > **3. Démarche.** On divise l’exposant $2\,027$ par $4$ : le reste indique la place dans le paquet.

  **Étape 1 : la division.** $2\,027 = 4 \times 506 + 3$.

  **Étape 2 : l’interprétation.** Après $506$ paquets complets, on avance encore de $3$ places dans la liste $7$, $9$, $3$, $1$. On tombe sur le troisième chiffre : $3$.

  **Conclusion.** Le dernier chiffre de $7^{2027}$ est $3$.

  > **4. Démarche.** Un entier est un multiple de $10$ quand il se termine par $0$. On cherche donc aussi le dernier chiffre de $3^{2027}$.

  **Étape 1 : les puissances de $3$.** Les derniers chiffres sont $3$, $9$, $7$, $1$, puis à nouveau $3$ : ils se répètent aussi par paquets de $4$.

  **Étape 2 : l’exposant $2\,027$.** Le reste est encore $3$ : le dernier chiffre de $3^{2027}$ est le troisième de la liste, $7$.

  **Étape 3 : la somme.** Les derniers chiffres sont $7$ et $3$, et $7 + 3 = 10$ : la somme se termine par $0$.

  **Conclusion.** $3^{2027} + 7^{2027}$ est un multiple de $10$.

  **À retenir.** Face à un exposant énorme, on calcule les premiers cas et on cherche une répétition. Ensuite, c’est le **reste** de la division de l’exposant par la longueur du paquet qui donne la réponse.
---
