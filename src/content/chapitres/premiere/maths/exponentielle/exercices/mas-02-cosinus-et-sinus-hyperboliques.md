---
titre: Cosinus et sinus hyperboliques
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - exponentielle
  - derivation
  - second-degre
ordre: 2
enonce: |
  On définit sur $\R$ les fonctions $\operatorname{ch}$ (« cosinus hyperbolique ») et $\operatorname{sh}$ (« sinus hyperbolique ») par

  $$
  \operatorname{ch}(x) = \frac{\mathrm{e}^{x} + \mathrm{e}^{-x}}{2}
  \qquad\text{et}\qquad
  \operatorname{sh}(x) = \frac{\mathrm{e}^{x} - \mathrm{e}^{-x}}{2}.
  $$

  La courbe de $\operatorname{ch}$ s’appelle la **chaînette** : c’est la forme que prend une chaîne ou un câble suspendu par ses deux extrémités.

  1. Premières propriétés.
     1. Calculer $\operatorname{ch}(0)$ et $\operatorname{sh}(0)$. Montrer que, pour tout réel $x$, $\operatorname{ch}(-x) = \operatorname{ch}(x)$ et $\operatorname{sh}(-x) = -\operatorname{sh}(x)$. Interpréter graphiquement.
     2. Montrer que $\operatorname{ch}' = \operatorname{sh}$ et $\operatorname{sh}' = \operatorname{ch}$.
     3. Montrer que, pour tout réel $x$, $\operatorname{ch}(x) + \operatorname{sh}(x) = \mathrm{e}^{x}$, $\operatorname{ch}(x) - \operatorname{sh}(x) = \mathrm{e}^{-x}$, puis $\operatorname{ch}^2(x) - \operatorname{sh}^2(x) = 1$.
  2. Variations.
     1. Montrer que $\operatorname{sh}(x) > 0$ si et seulement si $x > 0$.
     2. En déduire les variations de $\operatorname{ch}$ et montrer que $\operatorname{ch}(x) \geq 1$ pour tout réel $x$, avec égalité seulement pour $x = 0$. Étudier les variations de $\operatorname{sh}$.
  3. Une formule d’addition. Montrer que, pour tous réels $a$ et $b$ :
     $$
     \operatorname{ch}(a + b) = \operatorname{ch}(a)\operatorname{ch}(b) + \operatorname{sh}(a)\operatorname{sh}(b).
     $$
     En déduire que $\operatorname{ch}(2x) = 2\operatorname{ch}^2(x) - 1$ pour tout réel $x$.
  4. Équations.
     1. Résoudre dans $\R$ l’équation $\operatorname{ch}(x) - \operatorname{sh}(x) = \mathrm{e}^{2}$.
     2. Résoudre dans $\R$ l’équation $2\operatorname{ch}(x) = \mathrm{e} + \dfrac{1}{\mathrm{e}}$, en posant $X = \mathrm{e}^{x}$.
     3. Résoudre dans $\R$ l’équation $\operatorname{ch}(2x) = 2\operatorname{ch}(x) - 1$.
  5. La chaînette et la parabole.
     1. Soit $k$ la fonction définie sur $\R$ par $k(x) = \operatorname{sh}(x) - x$. Étudier les variations de $k$ et en déduire son signe.
     2. Soit $g$ la fonction définie sur $\R$ par $g(x) = \operatorname{ch}(x) - 1 - \dfrac{x^2}{2}$. Montrer que $g(x) \geq 0$ pour tout réel $x$. Interpréter graphiquement.
indices:
  - |
    Piste générale : revenir à chaque fois à la définition avec les exponentielles. La dérivée de $x \mapsto \mathrm{e}^{-x}$ est $x \mapsto -\mathrm{e}^{-x}$. Pour $\operatorname{ch}^2 - \operatorname{sh}^2$, utilise $A^2 - B^2 = (A - B)(A + B)$. Pour le signe de $\operatorname{sh}(x)$, compare $\mathrm{e}^{x}$ et $\mathrm{e}^{-x}$.
  - |
    Plus précis : pour 4.b, multiplie par $X = \mathrm{e}^{x} > 0$ : tu obtiens un trinôme en $X$ dont la somme des racines vaut $\mathrm{e} + \dfrac{1}{\mathrm{e}}$ et le produit vaut $1$. Pour 4.c, utilise la formule de la question 3. Pour 5.b, remarque que $g' = k$.
correction: |
  > **1.a. Démarche.** On remplace $x$ par $0$, puis par $-x$, dans les définitions.

  **Étape 1 : valeurs en $0$.** $\operatorname{ch}(0) = \dfrac{1 + 1}{2} = 1$ et $\operatorname{sh}(0) = \dfrac{1 - 1}{2} = 0$.

  **Étape 2 : parité.**

  $$
  \begin{aligned}
  \operatorname{ch}(-x) &= \frac{\mathrm{e}^{-x} + \mathrm{e}^{x}}{2} \\
  &= \operatorname{ch}(x),
  \end{aligned}
  $$

  $$
  \begin{aligned}
  \operatorname{sh}(-x) &= \frac{\mathrm{e}^{-x} - \mathrm{e}^{x}}{2} \\
  &= -\operatorname{sh}(x).
  \end{aligned}
  $$

  **Étape 3 : interprétation graphique.** La fonction $\operatorname{ch}$ est paire : sa courbe est symétrique par rapport à l’axe des ordonnées. La fonction $\operatorname{sh}$ est impaire : sa courbe est symétrique par rapport à l’origine.

  > **1.b. Démarche.** On dérive terme à terme, avec $(\mathrm{e}^{-x})' = -\mathrm{e}^{-x}$.

  $$
  \begin{aligned}
  \operatorname{ch}'(x) &= \frac{\mathrm{e}^{x} - \mathrm{e}^{-x}}{2} \\
  &= \operatorname{sh}(x),
  \end{aligned}
  $$

  $$
  \begin{aligned}
  \operatorname{sh}'(x) &= \frac{\mathrm{e}^{x} + \mathrm{e}^{-x}}{2} \\
  &= \operatorname{ch}(x).
  \end{aligned}
  $$

  > **1.c. Démarche.** On additionne et on soustrait les définitions, puis on factorise $\operatorname{ch}^2 - \operatorname{sh}^2$ comme une différence de deux carrés.

  **Étape 1 : somme et différence.**

  $$
  \operatorname{ch}(x) + \operatorname{sh}(x) = \dfrac{2\mathrm{e}^{x}}{2} = \mathrm{e}^{x},
  $$

  $$
  \operatorname{ch}(x) - \operatorname{sh}(x) = \dfrac{2\mathrm{e}^{-x}}{2} = \mathrm{e}^{-x}.
  $$

  **Étape 2 : différence des carrés.** On utilise $a^2 - b^2 = (a - b)(a + b)$ :

  $$
  \begin{aligned}
  & \operatorname{ch}^2(x) - \operatorname{sh}^2(x) \\
  =\ & \bigl(\operatorname{ch}(x) - \operatorname{sh}(x)\bigr)\bigl(\operatorname{ch}(x) + \operatorname{sh}(x)\bigr) \\
  =\ & \mathrm{e}^{-x}\,\mathrm{e}^{x} \\
  =\ & \mathrm{e}^{0} \\
  =\ & 1.
  \end{aligned}
  $$

  > **2.a. Démarche.** On se ramène à une comparaison d’exponentielles, puis on utilise $\mathrm{e}^{a} > \mathrm{e}^{b} \iff a > b$.

  $$
  \begin{aligned}
  \operatorname{sh}(x) > 0 &\iff \mathrm{e}^{x} > \mathrm{e}^{-x} \\
  &\iff x > -x \\
  &\iff x > 0.
  \end{aligned}
  $$

  De même, $\operatorname{sh}(x) < 0 \iff x < 0$.

  > **2.b. Démarche.** Le signe de $\operatorname{ch}' = \operatorname{sh}$ vient de 2.a ; celui de $\operatorname{sh}' = \operatorname{ch}$ est évident, car $\operatorname{ch}$ est une somme de nombres positifs.

  **Étape 1 : variations de $\operatorname{ch}$.** Pour tout réel $x$, $\operatorname{ch}'(x) = \operatorname{sh}(x)$. D’après 2.a, cette dérivée est négative sur $\interoo{-\infty}{0}$ et positive sur $\interoo{0}{+\infty}$. Donc $\operatorname{ch}$ est strictement décroissante sur $\interof{-\infty}{0}$, puis strictement croissante sur $\interfo{0}{+\infty}$.

  **Étape 2 : minimum de $\operatorname{ch}$.** Il est atteint en $0$, et seulement en $0$ :

  $$
  \operatorname{ch}(0) = \frac{\mathrm{e}^0 + \mathrm{e}^0}{2} = 1.
  $$

  **Étape 3 : variations de $\operatorname{sh}$.** Pour tout réel $x$, $\operatorname{sh}'(x) = \operatorname{ch}(x) \geq 1 > 0$.

  **Conclusion.** Pour tout réel $x$, $\operatorname{ch}(x) \geq 1$, avec égalité si et seulement si $x = 0$. La fonction $\operatorname{sh}$ est strictement croissante sur $\R$.

  > **3. Démarche.** On part du membre de droite, on développe les deux produits d’exponentielles avec $\mathrm{e}^{a}\mathrm{e}^{b} = \mathrm{e}^{a + b}$, et on regroupe.

  **Étape 1 : partir du membre de droite, multiplié par $4$.**

  $$
  \begin{aligned}
  & 4\bigl(\operatorname{ch}(a)\operatorname{ch}(b) + \operatorname{sh}(a)\operatorname{sh}(b)\bigr) \\
  =\ & (\mathrm{e}^{a} + \mathrm{e}^{-a})(\mathrm{e}^{b} + \mathrm{e}^{-b}) + (\mathrm{e}^{a} - \mathrm{e}^{-a})(\mathrm{e}^{b} - \mathrm{e}^{-b}).
  \end{aligned}
  $$

  **Étape 2 : développer les deux produits.** Le premier produit vaut $\mathrm{e}^{a + b} + \mathrm{e}^{a - b} + \mathrm{e}^{-a + b} + \mathrm{e}^{-a - b}$, le second $\mathrm{e}^{a + b} - \mathrm{e}^{a - b} - \mathrm{e}^{-a + b} + \mathrm{e}^{-a - b}$. Les termes du milieu s’éliminent :

  $$
  \begin{aligned}
  & 4\bigl(\operatorname{ch}(a)\operatorname{ch}(b) + \operatorname{sh}(a)\operatorname{sh}(b)\bigr) \\
  =\ & 2\mathrm{e}^{a + b} + 2\mathrm{e}^{-(a + b)} \\
  =\ & 4\operatorname{ch}(a + b).
  \end{aligned}
  $$

  On divise par $4$ : $\operatorname{ch}(a + b) = \operatorname{ch}(a)\operatorname{ch}(b) + \operatorname{sh}(a)\operatorname{sh}(b)$.

  **Étape 3 : cas particulier.** On prend $a = b = x$, puis on remplace $\operatorname{sh}^2(x)$ par $\operatorname{ch}^2(x) - 1$ (question 1.c) :

  $$
  \begin{aligned}
  \operatorname{ch}(2x) &= \operatorname{ch}^2(x) + \operatorname{sh}^2(x) \\
  &= 2\operatorname{ch}^2(x) - 1.
  \end{aligned}
  $$

  **Conclusion.** Les deux formules sont démontrées : $\operatorname{ch}(a + b) = \operatorname{ch}(a)\operatorname{ch}(b) + \operatorname{sh}(a)\operatorname{sh}(b)$ et $\operatorname{ch}(2x) = 2\operatorname{ch}^2(x) - 1$.

  > **4.a. Démarche.** D’après 1.c, le membre de gauche vaut $\mathrm{e}^{-x}$.

  D’après 1.c, l’équation s’écrit $\mathrm{e}^{-x} = \mathrm{e}^{2}$. Deux exponentielles sont égales si et seulement si leurs exposants le sont :

  $$
  \begin{aligned}
  \mathrm{e}^{-x} = \mathrm{e}^{2} &\iff -x = 2 \\
  &\iff x = -2.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{-2\}$.

  > **4.b. Démarche.** Avec $X = \mathrm{e}^{x}$, on a $\mathrm{e}^{-x} = \dfrac{1}{X}$. On multiplie par $X > 0$ pour obtenir un trinôme, puis on revient à $x$.

  **Étape 1 : équation en $X$.** On pose $X = \mathrm{e}^{x}$, avec $X > 0$. L’équation s’écrit $X + \dfrac{1}{X} = \mathrm{e} + \dfrac{1}{\mathrm{e}}$. On multiplie par $X$, qui est non nul :

  $$
  X^2 - \left(\mathrm{e} + \frac{1}{\mathrm{e}}\right)X + 1 = 0.
  $$

  **Étape 2 : racines du trinôme.** La somme des racines est $\mathrm{e} + \dfrac{1}{\mathrm{e}}$ et leur produit est $1$. Les nombres $\mathrm{e}$ et $\dfrac{1}{\mathrm{e}}$ ont cette somme et ce produit : ce sont les deux racines.

  *Autre méthode :* $\Delta = \left(\mathrm{e} + \dfrac{1}{\mathrm{e}}\right)^2 - 4 = \left(\mathrm{e} - \dfrac{1}{\mathrm{e}}\right)^2$, ce qui redonne les mêmes racines.

  **Étape 3 : retour à $x$.**

  - $\mathrm{e}^{x} = \mathrm{e} \iff x = 1$ ;
  - $\mathrm{e}^{x} = \dfrac{1}{\mathrm{e}} \iff \mathrm{e}^{x} = \mathrm{e}^{-1} \iff x = -1$.

  **Conclusion.** L’ensemble des solutions est $\{-1 \,;\, 1\}$, ce qui est cohérent avec la parité de $\operatorname{ch}$.

  > **4.c. Démarche.** On remplace $\operatorname{ch}(2x)$ par $2\operatorname{ch}^2(x) - 1$ : on obtient une équation du second degré en $Y = \operatorname{ch}(x)$.

  **Étape 1 : factorisation.**

  $$
  \begin{aligned}
  & 2\operatorname{ch}^2(x) - 1 = 2\operatorname{ch}(x) - 1 \\
  \iff\ & 2\operatorname{ch}^2(x) - 2\operatorname{ch}(x) = 0 \\
  \iff\ & 2\operatorname{ch}(x)\bigl(\operatorname{ch}(x) - 1\bigr) = 0 \\
  \iff\ & \operatorname{ch}(x) = 0 \ \text{ou} \ \operatorname{ch}(x) = 1.
  \end{aligned}
  $$

  **Étape 2 : les deux cas.** D’après 2.b :

  - $\operatorname{ch}(x) = 0$ est impossible, car $\operatorname{ch}(x) \geq 1$ ;
  - $\operatorname{ch}(x) = 1$ si et seulement si $x = 0$.

  **Conclusion.** L’ensemble des solutions est $\{0\}$.

  > **5.a. Démarche.** On dérive $k$ : sa dérivée $\operatorname{ch}(x) - 1$ est positive d’après 2.b. Le signe de $k$ s’obtient ensuite avec $k(0) = 0$.

  $k'(x) = \operatorname{ch}(x) - 1 \geq 0$, et ne s’annule qu’en $0$ : $k$ est strictement croissante sur $\R$. Comme $k(0) = \operatorname{sh}(0) - 0 = 0$ :

  - pour $x < 0$, $k(x) < k(0) = 0$ ;
  - pour $x > 0$, $k(x) > 0$.

  > **5.b. Démarche.** La dérivée de $g$ est exactement $k$, dont on connaît le signe : on en déduit les variations de $g$ et son minimum.

  **Étape 1 : variations et minimum de $g$.** $g'(x) = \operatorname{sh}(x) - x = k(x)$ : $g$ est décroissante sur $\interof{-\infty}{0}$ et croissante sur $\interfo{0}{+\infty}$. Son minimum est $g(0) = 1 - 1 - 0 = 0$. Donc $g(x) \geq 0$ pour tout réel $x$, c’est-à-dire

  $$
  \operatorname{ch}(x) \geq 1 + \frac{x^2}{2}.
  $$

  **Étape 2 : interprétation graphique.** Graphiquement, la chaînette est au-dessus de la parabole d’équation $y = 1 + \dfrac{x^2}{2}$, et elles se touchent au point $(0 \,;\, 1)$. Une chaînette ressemble à une parabole près de son sommet, mais elle monte plus vite.

  **À retenir.** Les identités sur $\operatorname{ch}$ et $\operatorname{sh}$ se démontrent en revenant à la définition et en utilisant $\mathrm{e}^{a}\mathrm{e}^{b} = \mathrm{e}^{a + b}$. Le changement d’inconnue $X = \mathrm{e}^{x}$ transforme une équation en trinôme. Et quand le signe d’une dérivée n’est pas évident, on étudie les **variations de cette dérivée** : ici, le signe de $k' = \operatorname{ch} - 1$ donne celui de $k = g'$, qui donne les variations de $g$.
---
