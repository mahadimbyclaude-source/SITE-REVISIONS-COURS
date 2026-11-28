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
  **1.a.** La valeur absolue est continue sur $\R$, et $x \mapsto x - 2$ aussi : par composition, $f$ est continue sur $\R$, en particulier en $2$. Directement : $\lim\limits_{x \to 2} \lvert x - 2 \rvert = 0 = f(2)$.

  **1.b.** Pour $h \neq 0$, $\dfrac{f(2 + h) - f(2)}{h} = \dfrac{\lvert h \rvert - 0}{h} = \dfrac{\lvert h \rvert}{h}$.

  - Si $h > 0$, ce taux vaut $\dfrac{h}{h} = 1$.
  - Si $h < 0$, il vaut $\dfrac{-h}{h} = -1$.

  Les limites à droite ($1$) et à gauche ($-1$) sont différentes : le taux d’accroissement n’a pas de limite, donc $f$ n’est pas dérivable en $2$. Graphiquement, la courbe forme un **angle** au point de coordonnées $(2\,;\,0)$ : deux demi-tangentes de coefficients directeurs $1$ et $-1$.

  **2.** La racine carrée est continue sur $\interfo{0}{+\infty}$, donc en $0$ : $\lim\limits_{x \to 0} \sqrt{x} = 0 = \sqrt{0}$. Pour $h > 0$ :

  $$
  \frac{\sqrt{h} - \sqrt{0}}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}.
  $$

  Quand $h$ tend vers $0$ (avec $h > 0$), $\sqrt{h}$ tend vers $0^+$, donc ce taux tend vers $+\infty$ : la racine carrée n’est pas dérivable en $0$. Sa courbe a une tangente **verticale** à l’origine.

  **3.** Pour $h \neq 0$, $\dfrac{g(h) - g(0)}{h} = \dfrac{h \lvert h \rvert}{h} = \lvert h \rvert$, qui tend vers $0$ quand $h$ tend vers $0$. Donc $g$ est dérivable en $0$, et $g'(0) = 0$.

  **4.** Une fonction dérivable en $a$ est continue en $a$, mais la réciproque est fausse. Les questions 1 et 2 donnent justement deux fonctions continues en un point sans y être dérivables : elles illustrent que la réciproque est fausse, sans contredire le théorème.
---
