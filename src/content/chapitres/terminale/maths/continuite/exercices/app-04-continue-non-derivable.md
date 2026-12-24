---
titre: Continue mais pas dérivable
type: application
notion: Continuité et dérivabilité
difficulte: Moyen
ordre: 4

enonce: |
  1. Soit $f$ la fonction définie sur $\R$ par $f(x) = \lvert x - 2 \rvert$.
     1. Justifier que $f$ est continue en $2$.
     2. Pour $h \neq 0$, simplifier $\dfrac{f(2 + h) - f(2)}{h}$ selon le signe de $h$. La fonction $f$ est-elle dérivable en $2$ ? Interpréter graphiquement.
  2. Montrer que la fonction racine carrée est continue en $0$ mais n’y est pas dérivable.
  3. Soit $g$ la fonction définie sur $\R$ par $g(x) = x \lvert x \rvert$. Montrer que $g$ est dérivable en $0$ et donner $g'(0)$.
  4. Rappeler le lien entre continuité et dérivabilité, et dire pourquoi les questions 1 et 2 n’y contredisent pas.

indices:
  - |
    Question 1.b : $f(2 + h) = \lvert h \rvert$, qui vaut $h$ si $h > 0$ et $-h$ si $h < 0$.
  - |
    Question 2 : pour $h > 0$, $\dfrac{\sqrt{h}}{h} = \dfrac{1}{\sqrt{h}}$. Question 3 : le taux d’accroissement en $0$ vaut $\dfrac{h \lvert h \rvert}{h} = \lvert h \rvert$.

correction: |
  > **1.a. Démarche.** On compare la limite de $f$ en $2$ avec $f(2)$, en utilisant la continuité des fonctions de référence.

  La fonction $x \mapsto x - 2$ est continue sur $\R$ et la valeur absolue aussi. Par composition, $f$ est continue sur $\R$. En particulier :

  $$
  \lim_{x \to 2} \lvert x - 2 \rvert = 0 = f(2).
  $$

  **Conclusion.** $f$ est continue en $2$.

  > **1.b. Démarche.** On calcule le taux d’accroissement en $2$. La valeur absolue oblige à distinguer $h > 0$ et $h < 0$.

  **Étape 1 : taux d’accroissement.** Pour $h \neq 0$ :

  $$
  \begin{aligned}
  \frac{f(2 + h) - f(2)}{h} &= \frac{\lvert 2 + h - 2 \rvert - 0}{h} \\
  &= \frac{\lvert h \rvert}{h}.
  \end{aligned}
  $$

  **Étape 2 : deux cas.**

  - Si $h > 0$, $\lvert h \rvert = h$ et le taux vaut $\dfrac{h}{h} = 1$.
  - Si $h < 0$, $\lvert h \rvert = -h$ et le taux vaut $\dfrac{-h}{h} = -1$.

  **Étape 3 : limite.** La limite à droite est $1$ et la limite à gauche est $-1$. Elles sont différentes, donc le taux n’a pas de limite quand $h$ tend vers $0$.

  **Conclusion.** $f$ n’est pas dérivable en $2$. Graphiquement, la courbe forme un angle au point $(2\,;\,0)$ : elle a deux demi-tangentes, de coefficients directeurs $-1$ à gauche et $1$ à droite.

  > **2. Démarche.** On traite séparément les deux affirmations : la continuité avec la limite de $\sqrt{x}$, la dérivabilité avec le taux d’accroissement.

  **Étape 1 : continuité.** $\lim\limits_{x \to 0} \sqrt{x} = 0 = \sqrt{0}$ : la fonction racine carrée est continue en $0$.

  **Étape 2 : taux d’accroissement.** Pour $h > 0$, comme $h = \sqrt{h} \times \sqrt{h}$ :

  $$
  \frac{\sqrt{0 + h} - \sqrt{0}}{h} = \frac{\sqrt{h}}{\sqrt{h} \times \sqrt{h}} = \frac{1}{\sqrt{h}}.
  $$

  **Étape 3 : limite.** Quand $h$ tend vers $0$ par valeurs positives, $\sqrt{h}$ tend vers $0$ en restant positif, donc $\dfrac{1}{\sqrt{h}}$ tend vers $+\infty$. Ce n’est pas une limite finie.

  **Conclusion.** La fonction racine carrée est continue en $0$ mais elle n’y est pas dérivable. Sa courbe a une tangente verticale à l’origine.

  > **3. Démarche.** La valeur absolue fait craindre un problème en $0$. On calcule quand même le taux d’accroissement : c’est lui qui décide.

  Pour $h \neq 0$ :

  $$
  \frac{g(h) - g(0)}{h} = \frac{h\lvert h \rvert - 0}{h} = \lvert h \rvert.
  $$

  Quand $h$ tend vers $0$, $\lvert h \rvert$ tend vers $0$, à gauche comme à droite.

  **Conclusion.** $g$ est dérivable en $0$ et $g'(0) = 0$.

  > **4. Démarche.** On énonce le théorème, puis on regarde dans quel sens il s’applique.

  **Théorème.** Si une fonction est dérivable en $a$, alors elle est continue en $a$. La réciproque est fausse.

  Les questions 1 et 2 donnent deux fonctions continues en un point sans y être dérivables. Elles montrent que la **réciproque** est fausse ; elles ne donnent aucune fonction dérivable qui ne serait pas continue.

  **Conclusion.** Il n’y a pas de contradiction : ce sont des contre-exemples de la réciproque.

  **À retenir.** Dérivable $\Rightarrow$ continue, mais pas l’inverse. La présence d’une valeur absolue ne suffit pas à conclure : on revient toujours au taux d’accroissement.
---
