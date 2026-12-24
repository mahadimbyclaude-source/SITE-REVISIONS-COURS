---
titre: Second membre exponentiel
type: application
notion: "Équation $y' = ay + f$"
difficulte: Moyen
ordre: 10

enonce: |
  1. On considère l’équation $(E_1) : y' + y = 2\mathrm{e}^x$.
     1. Déterminer le réel $k$ tel que la fonction $p(x) = k\,\mathrm{e}^x$ soit solution de $(E_1)$.
     2. En déduire les solutions de $(E_1)$, puis celle qui vaut $0$ en $0$.
  2. On considère l’équation $(E_2) : y' - y = \mathrm{e}^x$.
     1. Montrer qu’aucune fonction de la forme $x \mapsto k\,\mathrm{e}^x$ n’est solution de $(E_2)$.
     2. Vérifier que $q(x) = x\,\mathrm{e}^x$ est solution de $(E_2)$, puis donner toutes les solutions de $(E_2)$.

indices:
  - |
    Mets chaque équation sous la forme $y' = ay + f$ : $(E_1)$ s’écrit $y' = -y + 2\mathrm{e}^x$. Remplace $y$ par $k\mathrm{e}^x$ et identifie.
  - |
    Pour $(E_2)$, la fonction $k\mathrm{e}^x$ vérifie $y' - y = 0$ : elle ne peut pas donner $\mathrm{e}^x$. La dérivée de $x\mathrm{e}^x$ est $(1 + x)\mathrm{e}^x$.

correction: |
  > **1.a. Démarche.** On cherche une solution particulière de la même forme que le second membre ($k\mathrm{e}^x$), en remplaçant dans l’équation et en identifiant.

  **Étape 1 : remplacement dans l’équation.** Pour $p(x) = k\mathrm{e}^x$, on a $p'(x) = k\mathrm{e}^x$, donc $p'(x) + p(x) = 2k\mathrm{e}^x$.

  **Étape 2 : identification.** On veut $2k\mathrm{e}^x = 2\mathrm{e}^x$ pour tout réel $x$. Comme $\mathrm{e}^x \neq 0$, cela revient à $2k = 2$, donc $k = 1$.

  **Conclusion.** $k = 1$ : la fonction $p(x) = \mathrm{e}^x$ est une solution particulière de $(E_1)$.

  > **1.b. Démarche.** $(E_1)$ s’écrit $y' = -y + 2\mathrm{e}^x$ : ici $a = -1$. Les solutions sont $p + C\mathrm{e}^{-x}$, et la condition initiale donne $C$.

  **Étape 1 : toutes les solutions.** $(E_1)$ s’écrit $y' = -y + 2\mathrm{e}^x$, donc $a = -1$. Les solutions de $y' = -y$ sont $x \mapsto C\mathrm{e}^{-x}$. Les solutions de $(E_1)$ sont donc les fonctions $x \mapsto \mathrm{e}^x + C\mathrm{e}^{-x}$, avec $C \in \R$.

  **Étape 2 : condition initiale.** $y(0) = 0$ donne $1 + C = 0$, donc $C = -1$.

  **Conclusion.** La solution qui vaut $0$ en $0$ est $x \mapsto \mathrm{e}^x - \mathrm{e}^{-x}$.

  > **2.a. Démarche.** On essaie la même méthode et on constate qu’elle échoue : la fonction $k\mathrm{e}^x$ est déjà solution de l’équation sans second membre $y' = y$.

  **Étape 1 : remplacement dans l’équation.** Pour $y = k\mathrm{e}^x$, on a $y' = k\mathrm{e}^x$, donc $y' - y = k\mathrm{e}^x - k\mathrm{e}^x = 0$.

  **Étape 2 : comparaison.** Il faudrait $0 = \mathrm{e}^x$, ce qui est impossible, car l’exponentielle ne s’annule jamais.

  **Conclusion.** Aucune fonction de la forme $x \mapsto k\mathrm{e}^x$ n’est solution de $(E_2)$.

  > **2.b. Démarche.** L’énoncé propose une autre forme : on vérifie qu’elle convient, puis on applique le théorème avec $a = 1$.

  **Étape 1 : vérification pour $q$.** On dérive le produit : $q'(x) = 1 \times \mathrm{e}^x + x\,\mathrm{e}^x$. Donc :

  $$
  q'(x) - q(x) = \mathrm{e}^x + x\,\mathrm{e}^x - x\,\mathrm{e}^x = \mathrm{e}^x.
  $$

  $q$ est solution de $(E_2)$.

  **Étape 2 : toutes les solutions.** $(E_2)$ s’écrit $y' = y + \mathrm{e}^x$, donc $a = 1$. Les solutions de $y' = y$ sont $x \mapsto C\mathrm{e}^x$.

  **Conclusion.** Les solutions de $(E_2)$ sont les fonctions $x \mapsto x\,\mathrm{e}^x + C\mathrm{e}^x = (x + C)\mathrm{e}^x$, avec $C \in \R$.

  **À retenir.** On cherche d’abord une solution particulière de la même forme que le second membre. Si cette forme est déjà solution de l’équation sans second membre, elle ne peut pas convenir : l’énoncé propose alors une autre forme (souvent multipliée par $x$), qu’il suffit de vérifier.
---
