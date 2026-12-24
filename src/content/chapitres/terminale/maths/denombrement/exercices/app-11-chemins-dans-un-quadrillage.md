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

  **Étape 1 : déplacement horizontal.** L’abscisse passe de $0$ à $5$ : il faut $5$ pas $D$.

  **Étape 2 : déplacement vertical.** L’ordonnée passe de $0$ à $4$ : il faut $4$ pas $H$.

  **Conclusion.** Un chemin compte $5 + 4 = 9$ pas : $5$ pas $D$ et $4$ pas $H$.

  > **2. Démarche.** Un chemin est un mot de $9$ lettres ; il suffit de choisir quelles positions reçoivent un $H$ (les autres reçoivent un $D$). C’est un choix de $4$ positions parmi $9$, sans ordre.

  $$
  \begin{aligned}
  \binom{9}{4} &= \frac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} \\
  &= \frac{3\,024}{24} \\
  &= 126.
  \end{aligned}
  $$

  **Conclusion.** Il existe $126$ chemins de $A$ à $B$.

  *Vérification :* choisir plutôt les positions des $5$ pas $D$ donne $\dbinom{9}{5}$, qui vaut aussi $126$ par symétrie.

  > **3. Démarche.** On découpe en deux trajets successifs indépendants, et on multiplie.

  **Étape 1 : de $A$ à $C$.** Il faut $2$ pas $D$ et $1$ pas $H$, soit $3$ pas : $\dbinom{3}{1} = 3$ chemins.

  **Étape 2 : de $C$ à $B$.** Il faut $5 - 2 = 3$ pas $D$ et $4 - 1 = 3$ pas $H$, soit $6$ pas : $\dbinom{6}{3} = 20$ chemins.

  **Étape 3 : produit.** $3 \times 20 = 60$.

  **Conclusion.** $60$ chemins passent par $C$.

  > **4. Démarche.** Complémentaire dans l’ensemble de tous les chemins.

  Un chemin passe par $C$, ou bien il l’évite : $126 - 60 = 66$.

  **Conclusion.** $66$ chemins évitent le point $C$.

  > **5. Démarche.** Les chemins sont équiprobables : cas favorables sur cas possibles.

  $$
  p = \frac{60}{126} = \frac{10}{21} \approx 0{,}48.
  $$

  **Conclusion.** La probabilité que le chemin passe par $C$ est $\dfrac{10}{21}$, soit environ $0{,}48$.

  **À retenir.** Un chemin dans un quadrillage est une suite de pas : on le code par un mot, et on compte les positions de l’une des lettres avec $\dbinom{n}{k}$. Pour imposer un point de passage, on multiplie le nombre de chemins avant et après ce point.
---
