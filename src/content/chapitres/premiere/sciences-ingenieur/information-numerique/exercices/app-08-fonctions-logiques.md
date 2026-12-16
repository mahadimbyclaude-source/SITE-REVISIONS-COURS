---
titre: Fonctions logiques
type: application
notion: Logique combinatoire
difficulte: Moyen
ordre: 8

enonce: |
  1. Dresser la table de vérité de la fonction $S = a \cdot \overline{b}$.
  2. Un éclairage de couloir s’allume ($L = 1$) si le détecteur de présence détecte quelqu’un ($p = 1$) **et** s’il fait sombre ($s = 1$). Écrire l’équation de $L$.
  3. On ajoute un interrupteur de forçage $f$ : quand $f = 1$, la lumière est allumée quoi qu’il arrive. Écrire la nouvelle équation et dresser sa table de vérité.
  4. Une alarme de voiture sonne ($A = 1$) si une portière est ouverte ($d = 1$) alors que l’alarme est activée ($e = 1$), ou si une vitre est brisée ($v = 1$) alors que l’alarme est activée. Écrire l’équation de $A$, puis la simplifier.

indices:
  - |
    $\overline{b}$ vaut $1$ quand $b = 0$. Le ET vaut $1$ seulement si toutes ses entrées valent $1$ ; le OU vaut $1$ dès qu’une entrée vaut $1$.
  - |
    Question 4 : $A = d \cdot e + v \cdot e$ ; on peut « mettre $e$ en facteur », comme en calcul.

correction: |
  > **1. Démarche.** On calcule $\overline{b}$, puis le ET avec $a$.

  | $a$ | $b$ | $\overline{b}$ | $S$ |
  | --- | --- | --- | --- |
  | $0$ | $0$ | $1$ | $0$ |
  | $0$ | $1$ | $0$ | $0$ |
  | $1$ | $0$ | $1$ | $1$ |
  | $1$ | $1$ | $0$ | $0$ |

  $S$ vaut $1$ seulement si $a = 1$ et $b = 0$.

  > **2. Démarche.** Les deux conditions doivent être vraies en même temps : ET.

  $L = p \cdot s$.

  > **3. Démarche.** La lumière s’allume si la condition précédente est vraie **ou** si $f = 1$.

  $L = p \cdot s + f$.

  | $f$ | $p$ | $s$ | $L$ |
  | --- | --- | --- | --- |
  | $0$ | $0$ | $0$ | $0$ |
  | $0$ | $0$ | $1$ | $0$ |
  | $0$ | $1$ | $0$ | $0$ |
  | $0$ | $1$ | $1$ | $1$ |
  | $1$ | $\ast$ | $\ast$ | $1$ |

  (La dernière ligne résume les quatre cas où $f = 1$, quelles que soient $p$ et $s$.)

  > **4. Démarche.** Deux situations reliées par OU, chacune étant un ET ; puis factorisation par $e$.

  $A = d \cdot e + v \cdot e = (d + v) \cdot e$ : l’alarme sonne si elle est activée **et** si une portière est ouverte **ou** une vitre brisée.

  **À retenir.** On traduit un cahier des charges en équation logique avec ET (toutes les conditions), OU (au moins une) et NON (l’inverse). Les règles de calcul (facteur commun) permettent de simplifier.
---
