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

  Pour $p(x) = k\mathrm{e}^x$, on a $p'(x) = k\mathrm{e}^x$, donc $p'(x) + p(x) = 2k\mathrm{e}^x$. On veut $2k\mathrm{e}^x = 2\mathrm{e}^x$ pour tout $x$, soit $k = 1$ : $p(x) = \mathrm{e}^x$.

  > **1.b. Démarche.** $(E_1)$ s’écrit $y' = -y + 2\mathrm{e}^x$ : ici $a = -1$. Les solutions sont $p + C\mathrm{e}^{-x}$, et la condition initiale donne $C$.

  Les solutions de $(E_1)$ sont les fonctions $x \mapsto \mathrm{e}^x + C\mathrm{e}^{-x}$, $C \in \R$. La condition $y(0) = 0$ donne $1 + C = 0$, soit $C = -1$ : la solution est $x \mapsto \mathrm{e}^x - \mathrm{e}^{-x}$.

  > **2.a. Démarche.** On essaie la même méthode et on constate qu’elle échoue : la fonction $k\mathrm{e}^x$ est déjà solution de l’équation sans second membre $y' = y$.

  Pour $y = k\mathrm{e}^x$ : $y' - y = k\mathrm{e}^x - k\mathrm{e}^x = 0$, qui ne peut pas être égal à $\mathrm{e}^x$ (qui ne s’annule jamais). Aucune fonction $k\mathrm{e}^x$ n’est solution de $(E_2)$.

  > **2.b. Démarche.** L’énoncé propose une autre forme : on vérifie qu’elle convient, puis on applique le théorème avec $a = 1$.

  $q'(x) = \mathrm{e}^x + x\mathrm{e}^x$, donc $q'(x) - q(x) = \mathrm{e}^x$ : $q$ est solution de $(E_2)$.

  $(E_2)$ s’écrit $y' = y + \mathrm{e}^x$, avec $a = 1$. Ses solutions sont les fonctions $x \mapsto x\,\mathrm{e}^x + C\mathrm{e}^x = (x + C)\mathrm{e}^x$, $C \in \R$.

  **À retenir.** On cherche d’abord une solution particulière de la même forme que le second membre. Si cette forme est déjà solution de l’équation sans second membre, elle ne peut pas convenir : l’énoncé propose alors une autre forme (souvent multipliée par $x$), qu’il suffit de vérifier.
---
