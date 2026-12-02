---
titre: Chemins dans un quadrillage
type: application
notion: Combinaisons
difficulte: Moyen
ordre: 11

enonce: |
  Dans un repère, on se déplace sur les lignes d’un quadrillage, du point $A(0\,;\,0)$ au point $B(5\,;\,4)$, en faisant uniquement des pas d’une unité vers la droite ($D$) ou vers le haut ($H$).

  1. Combien de pas compte un chemin de $A$ à $B$ ? Combien de pas $D$ et de pas $H$ ?
  2. Combien existe-t-il de chemins de $A$ à $B$ ?
  3. Combien de chemins passent par le point $C(2\,;\,1)$ ?
  4. Combien de chemins évitent le point $C$ ?
  5. On choisit un chemin au hasard parmi tous les chemins de $A$ à $B$. Quelle est la probabilité qu’il passe par $C$ ? Arrondir au centième.

indices:
  - |
    Un chemin est un mot de $9$ lettres formé de $5$ lettres $D$ et de $4$ lettres $H$. Il est entièrement déterminé par les positions des $4$ lettres $H$ parmi les $9$.
  - |
    Un chemin passant par $C$ est formé d’un chemin de $A$ à $C$, **suivi** d’un chemin de $C$ à $B$ : principe multiplicatif. De $C$ à $B$, il faut $3$ pas $D$ et $3$ pas $H$.

correction: |
  > **1. Démarche.** On regarde de combien on doit avancer horizontalement et verticalement.

  Il faut avancer de $5$ vers la droite et de $4$ vers le haut : un chemin compte $9$ pas, dont $5$ pas $D$ et $4$ pas $H$.

  > **2. Démarche.** Un chemin est un mot de $9$ lettres ; il suffit de choisir quelles positions reçoivent un $H$ (les autres reçoivent un $D$). C’est un choix de $4$ positions parmi $9$, sans ordre.

  $\dbinom{9}{4} = \dfrac{9 \times 8 \times 7 \times 6}{24} = 126$ chemins.

  > **3. Démarche.** On découpe en deux trajets successifs indépendants, et on multiplie.

  - De $A(0\,;\,0)$ à $C(2\,;\,1)$ : $3$ pas, dont $1$ pas $H$, soit $\dbinom{3}{1} = 3$ chemins.
  - De $C(2\,;\,1)$ à $B(5\,;\,4)$ : $6$ pas, dont $3$ pas $H$, soit $\dbinom{6}{3} = 20$ chemins.

  Il y a $3 \times 20 = 60$ chemins passant par $C$.

  > **4. Démarche.** Complémentaire dans l’ensemble de tous les chemins.

  $126 - 60 = 66$ chemins évitent $C$.

  > **5. Démarche.** Les chemins sont équiprobables : cas favorables sur cas possibles.

  $P = \dfrac{60}{126} = \dfrac{10}{21} \approx 0,48$.

  **À retenir.** Un chemin dans un quadrillage est une suite de pas : on le code par un mot, et on compte les positions de l’une des lettres avec $\dbinom{n}{k}$. Pour imposer un point de passage, on multiplie le nombre de chemins avant et après ce point.
---
