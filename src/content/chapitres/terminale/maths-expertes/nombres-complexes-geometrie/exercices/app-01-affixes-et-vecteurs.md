---
titre: Affixes de points et de vecteurs
type: application
notion: Plan complexe
difficulte: Facile
ordre: 1

enonce: |
  Dans le plan complexe, on considère les points $A$, $B$, $C$ d’affixes $z_A = 2 + \mathrm{i}$, $z_B = -1 + 3\mathrm{i}$ et $z_C = -2 - 2\mathrm{i}$.

  1. Placer les points $A$, $B$, $C$ dans un repère.
  2. Donner les affixes des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
  3. Déterminer l’affixe du milieu $I$ de $[AC]$.
  4. Déterminer l’affixe du point $D$ tel que $ABCD$ soit un parallélogramme.
  5. Placer le point $A'$ d’affixe $\overline{z_A}$. Quelle transformation envoie $A$ sur $A'$ ?

indices:
  - |
    $z_{\overrightarrow{AB}} = z_B - z_A$, et le milieu de $[AC]$ a pour affixe $\dfrac{z_A + z_C}{2}$.
  - |
    $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$, c’est-à-dire $z_B - z_A = z_C - z_D$. Isole $z_D$.

correction: |
  > **1. Démarche.** Le point d’affixe $a + \mathrm{i}b$ a pour coordonnées $(a\,;\,b)$.

  | Point | Affixe | Coordonnées |
  | --- | --- | --- |
  | $A$ | $2 + \mathrm{i}$ | $(2\,;\,1)$ |
  | $B$ | $-1 + 3\mathrm{i}$ | $(-1\,;\,3)$ |
  | $C$ | $-2 - 2\mathrm{i}$ | $(-2\,;\,-2)$ |

  On place chaque point en lisant l’abscisse (partie réelle), puis l’ordonnée (partie imaginaire).

  > **2. Démarche.** L’affixe d’un vecteur $\overrightarrow{AB}$ est « arrivée moins départ ».

  **Vecteur $\overrightarrow{AB}$.**

  $$
  \begin{aligned}
  z_B - z_A &= -1 + 3\mathrm{i} - (2 + \mathrm{i}) \\
  &= -3 + 2\mathrm{i}.
  \end{aligned}
  $$

  **Vecteur $\overrightarrow{AC}$.**

  $$
  \begin{aligned}
  z_C - z_A &= -2 - 2\mathrm{i} - (2 + \mathrm{i}) \\
  &= -4 - 3\mathrm{i}.
  \end{aligned}
  $$

  > **3. Démarche.** On fait la moyenne des affixes des extrémités.

  $$
  \begin{aligned}
  z_I &= \frac{z_A + z_C}{2} \\
  &= \frac{(2 + \mathrm{i}) + (-2 - 2\mathrm{i})}{2} \\
  &= -\frac{1}{2}\mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** $I$ a pour affixe $-\dfrac{1}{2}\mathrm{i}$ : il est sur l’axe imaginaire.

  > **4. Démarche.** On traduit l’égalité de vecteurs $\overrightarrow{AB} = \overrightarrow{DC}$ avec les affixes, puis on isole $z_D$.

  **Étape 1 : égalité de vecteurs.** $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$, c’est-à-dire $z_B - z_A = z_C - z_D$.

  **Étape 2 : isoler $z_D$.**

  $$
  \begin{aligned}
  z_D &= z_A + z_C - z_B \\
  &= 2 + \mathrm{i} - 2 - 2\mathrm{i} + 1 - 3\mathrm{i} \\
  &= 1 - 4\mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** $D$ a pour affixe $1 - 4\mathrm{i}$.

  *Vérification :* les diagonales ont le même milieu. Le milieu de $[BD]$ a pour affixe $\dfrac{(-1 + 3\mathrm{i}) + (1 - 4\mathrm{i})}{2} = -\dfrac{1}{2}\mathrm{i} = z_I$.

  > **5. Démarche.** Le conjugué change le signe de la partie imaginaire, donc de l’ordonnée.

  **Étape 1 : coordonnées.** $\overline{z_A} = 2 - \mathrm{i}$, donc $A'(2\,;\,-1)$.

  **Étape 2 : transformation.** $A(2\,;\,1)$ et $A'(2\,;\,-1)$ ont la même abscisse et des ordonnées opposées.

  **Conclusion.** $A'$ est l’image de $A$ par la symétrie dont l’axe est l’axe réel.

  **À retenir.** Les affixes se manipulent comme des coordonnées : différence pour un vecteur, moyenne pour un milieu. Une égalité de vecteurs se traduit par une égalité de différences d’affixes.
---
