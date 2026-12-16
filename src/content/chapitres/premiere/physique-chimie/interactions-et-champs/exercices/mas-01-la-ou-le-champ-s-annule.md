---
titre: Là où le champ s’annule
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - interactions-et-champs
  - Second degré (spé maths)
ordre: 1
enonce: |
  Entre deux objets qui créent chacun un champ, il peut exister un point où les deux champs se compensent exactement. On cherche ces points dans trois situations.

  Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; masse de la Terre $M_\mathrm{T} = 5,97 \times 10^{24}$ kg ; masse de la Lune $M_\mathrm{L} = 7,35 \times 10^{22}$ kg ; distance Terre-Lune (de centre à centre) $D = 3,84 \times 10^{8}$ m.

  **Partie A. Entre la Terre et la Lune**

  On cherche, sur le segment qui joint les centres de la Terre et de la Lune, le point $P$ où le champ de gravitation total est nul. On note $x$ la distance de $P$ au centre de la Terre.

  1. Représenter, en un point situé entre la Terre et la Lune, les champs de gravitation $\vec{\mathcal{G}}_\mathrm{T}$ et $\vec{\mathcal{G}}_\mathrm{L}$ créés par chaque astre. Pourquoi peuvent-ils se compenser entre les deux astres, et pas à l’extérieur du segment ?
  2. Montrer que $x$ vérifie $\dfrac{x}{D - x} = \sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$.
  3. Calculer $x$, puis la distance de $P$ au centre de la Lune. Commenter.
  4. Un vaisseau va de la Terre à la Lune. Décrire l’évolution de la force de gravitation totale qu’il subit au cours du trajet. Pourquoi le voyage retour demande-t-il beaucoup moins de carburant ?

  **Partie B. Deux charges électriques**

  Deux charges ponctuelles fixes sont placées en $A$ et $B$, avec $AB = d = 30$ cm.

  5. Les charges valent $q_A = q$ et $q_B = 4q$, avec $q > 0$. Montrer que le champ électrostatique total s’annule en un point du segment $[AB]$, et préciser sa position.
  6. On remplace la charge en $B$ par $q_B = -4q$. Expliquer pourquoi le champ ne peut plus s’annuler entre $A$ et $B$. Montrer qu’il s’annule en un point de la droite $(AB)$, situé du côté de $A$, et préciser sa position.
  7. Une petite charge d’essai placée au point trouvé à la question 5 subit une force nulle. Si on la déplace légèrement vers $B$, dans quel sens est la force qu’elle subit ? Discuter selon le signe de la charge d’essai.
indices:
  - |
    Piste générale : un champ de gravitation est toujours dirigé vers l’astre qui le crée ; un champ électrostatique s’éloigne d’une charge positive et se dirige vers une charge négative. Les deux champs doivent être de sens opposés **et** de même valeur : on écrit l’égalité des valeurs, puis on prend la racine carrée.
  - |
    Plus précis : $G\,\dfrac{M_\mathrm{T}}{x^2} = G\,\dfrac{M_\mathrm{L}}{(D - x)^2}$. Le rapport $\sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$ vaut environ $9,0$. Pour les charges : $\dfrac{q}{x^2} = \dfrac{4q}{(d - x)^2}$ donne $d - x = 2x$ ; pour $q_B = -4q$, on cherche un point $M$ avec $MB = MA + d$ et $MB = 2\,MA$.
correction: |
  > **1. Démarche.** On représente chaque champ dirigé vers l’astre qui le crée, et on compare les sens.

  En un point entre les deux astres, $\vec{\mathcal{G}}_\mathrm{T}$ est dirigé vers la Terre et $\vec{\mathcal{G}}_\mathrm{L}$ vers la Lune : ils sont de sens opposés et peuvent se compenser s’ils ont la même valeur. À l’extérieur du segment, les deux astres sont du même côté : les deux champs ont le même sens et s’ajoutent, ils ne peuvent pas se compenser.

  > **2. Démarche.** On écrit l’égalité des valeurs des deux champs en $P$, puis on prend la racine carrée (tout est positif).

  $$
  G\,\frac{M_\mathrm{T}}{x^2} = G\,\frac{M_\mathrm{L}}{(D - x)^2} \iff \frac{x^2}{(D - x)^2} = \frac{M_\mathrm{T}}{M_\mathrm{L}} \iff \frac{x}{D - x} = \sqrt{\frac{M_\mathrm{T}}{M_\mathrm{L}}}.
  $$

  > **3. Démarche.** On note $r = \sqrt{\dfrac{M_\mathrm{T}}{M_\mathrm{L}}}$ et on résout l’équation du premier degré $x = r\,(D - x)$.

  $r = \sqrt{\dfrac{5,97 \times 10^{24}}{7,35 \times 10^{22}}} \approx 9,01$, donc $x = \dfrac{r}{1 + r}\,D \approx 0,900 \times 3,84 \times 10^{8} \approx 3,46 \times 10^{8}$ m. Le point $P$ est à environ $3,8 \times 10^{7}$ m du centre de la Lune : à $90$ % du trajet. La Lune est $81$ fois moins massive que la Terre, mais le champ diminue comme le carré de la distance : il suffit d’être $9$ fois plus près de la Lune pour que les deux champs se compensent.

  > **4. Démarche.** On regarde quel astre l’emporte de part et d’autre de $P$.

  Au départ, la force totale est dirigée vers la Terre et s’oppose au mouvement ; elle diminue en valeur jusqu’à s’annuler en $P$, puis elle est dirigée vers la Lune et « aide » le vaisseau. Il faut donc beaucoup d’énergie pour monter jusqu’en $P$, très loin de la Terre. Au retour, il suffit de remonter de la Lune jusqu’en $P$, à $3,8 \times 10^{7}$ m seulement, contre une Lune bien moins attractive : ensuite, la Terre attire le vaisseau. D’où l’économie de carburant.

  > **5. Démarche.** Les deux charges sont positives : leurs champs s’éloignent d’elles, ils sont de sens opposés entre $A$ et $B$. On égale les valeurs.

  Entre $A$ et $B$, $\vec{E}_A$ est dirigé de $A$ vers $B$ et $\vec{E}_B$ de $B$ vers $A$ : ils peuvent se compenser. En notant $x = AM$ :

  $$
  k\,\frac{q}{x^2} = k\,\frac{4q}{(d - x)^2} \iff (d - x)^2 = 4x^2 \iff d - x = 2x \iff x = \frac{d}{3} = 10\ \text{cm}.
  $$

  (On a pris la racine positive, car $0 < x < d$.) Le champ s’annule à $10$ cm de $A$, plus près de la plus petite charge.

  > **6. Démarche.** Les charges sont de signes opposés : entre elles, les deux champs ont le même sens. En dehors du segment, du côté de la plus petite charge, ils sont opposés ; on égale les valeurs.

  Entre $A$ et $B$, $\vec{E}_A$ s’éloigne de $A$ (vers $B$) et $\vec{E}_B$ se dirige vers $B$ : les deux champs pointent vers $B$, ils s’ajoutent. Sur la droite $(AB)$, au-delà de $A$ (du côté opposé à $B$), $\vec{E}_A$ s’éloigne de $A$ et $\vec{E}_B$ pointe vers $B$ : ils sont opposés. En un point $M$ à la distance $y$ de $A$, on a $MB = y + d$ et

  $$
  k\,\frac{q}{y^2} = k\,\frac{4q}{(y + d)^2} \iff y + d = 2y \iff y = d = 30\ \text{cm}.
  $$

  Au-delà de $B$, le champ de $B$, plus proche et plus intense, l’emporterait toujours. Le champ s’annule à $30$ cm de $A$, du côté opposé à $B$.

  > **7. Démarche.** Si on se rapproche de $B$, le champ de $B$ l’emporte ; on en déduit le sens du champ total, puis celui de la force $\vec{F} = q'\,\vec{E}$.

  En se rapprochant de $B$, le champ créé par $B$ augmente et celui créé par $A$ diminue : le champ total est dirigé comme $\vec{E}_B$, de $B$ vers $A$. Pour une charge d’essai positive, la force est dirigée vers $A$ : elle la ramène vers le point d’équilibre, qui est stable sur le segment. Pour une charge d’essai négative, la force est dirigée vers $B$ : elle l’éloigne encore plus, l’équilibre est instable.

  **À retenir.** Pour trouver un point où deux champs se compensent, on cherche d’abord la région où ils sont de sens opposés, puis on égale leurs valeurs. Les champs variant comme $\dfrac{1}{d^2}$, ce point est toujours plus proche de la source la plus faible.
---
