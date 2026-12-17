---
titre: Le jeu des quantificateurs
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - quantificateurs
ordre: 1

enonce: |
  On admet que pour tout réel $x$, il existe un entier naturel strictement supérieur à $x$. On note $\N^*$ l’ensemble des entiers naturels non nuls.

  **Partie A. Vrai ou faux ?**

  Dire si chaque proposition est vraie ou fausse, et le démontrer.

  1. $\forall x \in \R,\ \exists y \in \R,\ y^2 = x$
  2. $\exists y \in \R,\ \forall x \in \R,\ xy = x$
  3. $\forall \varepsilon > 0,\ \exists n \in \N^*,\ \dfrac{1}{n} < \varepsilon$
  4. $\exists n \in \N^*,\ \forall \varepsilon > 0,\ \dfrac{1}{n} < \varepsilon$
  5. $\exists x \in \R,\ \forall y \in \R,\ x \leq y^2 - 2y$
  6. $\forall x \in \R,\ \exists y \in \R,\ \forall z \in \R,\ x + y \leq z^2$

  **Partie B. Être constante**

  Soit $f$ une fonction définie sur $\R$. On considère les trois propositions :

  - (i) $\exists c \in \R,\ \forall x \in \R,\ f(x) = c$ ;
  - (ii) $\forall x \in \R,\ \exists c \in \R,\ f(x) = c$ ;
  - (iii) $\forall x \in \R,\ \forall y \in \R,\ f(x) = f(y)$.

  7. Montrer que (ii) est vraie quelle que soit la fonction $f$.
  8. Montrer que (i) et (iii) sont vraies en même temps (si l’une est vraie, l’autre aussi).
  9. Écrire la négation de (i) et celle de (iii).

  **Partie C. Tendre vers 0**

  On dit qu’une suite $(u_n)$ **tend vers** $0$ si $\forall \varepsilon > 0,\ \exists N \in \N,\ \forall n \geq N,\ |u_n| < \varepsilon$.

  10. Montrer que la suite définie par $u_n = \dfrac{1}{n + 1}$ tend vers $0$.
  11. Écrire la négation de la définition, et montrer que la suite définie par $v_n = (-1)^n$ ne tend pas vers $0$.
  12. On échange deux quantificateurs : on suppose que $\exists N \in \N,\ \forall \varepsilon > 0,\ \forall n \geq N,\ |u_n| < \varepsilon$. Montrer qu’alors $u_n = 0$ pour tout $n \geq N$.

indices:
  - |
    Question 3 : pour un $\varepsilon$ donné, prends un entier $n > \dfrac{1}{\varepsilon}$. Question 4 : pour un $n$ donné, essaie $\varepsilon = \dfrac{1}{n}$. Question 5 : forme canonique. Question 6 : choisis $y$ en fonction de $x$ pour que $x + y = 0$.
  - |
    Question 8 : si (i), deux valeurs de $f$ valent toutes deux $c$ ; si (iii), pose $c = f(0)$. Question 11 : prends $\varepsilon = \dfrac{1}{2}$. Question 12 : si $u_n \neq 0$, essaie $\varepsilon = |u_n|$.

correction: |
  > **1. Démarche.** On cherche un $x$ qui n’a pas de racine carrée.

  Fausse : pour $x = -1$, aucun réel $y$ ne vérifie $y^2 = -1$.

  > **2. Démarche.** On cherche un $y$ qui marche pour tous les $x$.

  Vraie : $y = 1$ convient, car $x \times 1 = x$ pour tout réel $x$.

  > **3. Démarche.** $\varepsilon$ est donné d’abord ; on choisit $n$ en fonction de $\varepsilon$.

  Vraie. Soit $\varepsilon > 0$, et $n$ un entier tel que $n > \dfrac{1}{\varepsilon}$ ; alors $n > 0$, donc $n \in \N^*$, et $\dfrac{1}{n} < \varepsilon$ (on multiplie $\dfrac{1}{\varepsilon} < n$ par $\dfrac{\varepsilon}{n} > 0$).

  > **4. Démarche.** On montre la négation : $\forall n \in \N^*,\ \exists \varepsilon > 0,\ \dfrac{1}{n} \geq \varepsilon$.

  Fausse. Soit $n \in \N^*$ ; pour $\varepsilon = \dfrac{1}{n} > 0$, on n’a pas $\dfrac{1}{n} < \varepsilon$. Aucun $n$ ne convient pour tous les $\varepsilon$.

  > **5. Démarche.** On minore $y^2 - 2y$ par un nombre qui ne dépend pas de $y$.

  Vraie. Pour tout réel $y$, $y^2 - 2y = (y - 1)^2 - 1 \geq -1$. Donc $x = -1$ convient.

  > **6. Démarche.** Pour $x$ donné, on choisit $y$ pour que $x + y$ soit inférieur à tous les carrés.

  Vraie. Soit $x \in \R$ et $y = -x$. Pour tout réel $z$, $x + y = 0 \leq z^2$.

  > **7. Démarche.** Pour chaque $x$, le nombre $c$ peut dépendre de $x$.

  Soit $x \in \R$ ; $c = f(x)$ convient. Donc (ii) est vraie pour toute fonction : elle ne dit rien du tout.

  > **8. Démarche.** On montre les deux implications.

  Si (i) est vraie, avec un réel $c$ : pour tous réels $x$ et $y$, $f(x) = c = f(y)$, donc (iii) est vraie. Si (iii) est vraie, posons $c = f(0)$ : pour tout réel $x$, $f(x) = f(0) = c$ (on applique (iii) avec $y = 0$), donc (i) est vraie.

  > **9. Démarche.** On échange les quantificateurs et on nie l’égalité.

  Négation de (i) : $\forall c \in \R,\ \exists x \in \R,\ f(x) \neq c$. Négation de (iii) : $\exists x \in \R,\ \exists y \in \R,\ f(x) \neq f(y)$. Les deux disent que $f$ n’est pas constante.

  > **10. Démarche.** Pour $\varepsilon$ donné, on cherche un rang $N$ qui dépend de $\varepsilon$.

  Soit $\varepsilon > 0$, et $N$ un entier tel que $N > \dfrac{1}{\varepsilon}$. Pour tout $n \geq N$ : $n + 1 > N > \dfrac{1}{\varepsilon}$, donc $|u_n| = \dfrac{1}{n + 1} < \varepsilon$. La suite tend vers $0$.

  > **11. Démarche.** On nie, puis on trouve un $\varepsilon$ que la suite ne respecte jamais.

  La négation s’écrit $\exists \varepsilon > 0,\ \forall N \in \N,\ \exists n \geq N,\ |u_n| \geq \varepsilon$. Pour $(v_n)$, prenons $\varepsilon = \dfrac{1}{2}$ : soit $N \in \N$, alors $n = N$ convient, car $|v_N| = 1 \geq \dfrac{1}{2}$. Donc $(v_n)$ ne tend pas vers $0$.

  > **12. Démarche.** On raisonne par l’absurde, sur un $n \geq N$ quelconque.

  Soit $n \geq N$. Si $u_n \neq 0$, alors $\varepsilon = |u_n| > 0$, et l’hypothèse donne $|u_n| < |u_n|$ : c’est impossible. Donc $u_n = 0$. En échangeant « $\exists N$ » et « $\forall \varepsilon$ », on obtient une propriété beaucoup plus forte : la suite est nulle à partir du rang $N$.

  **À retenir.** Dans une phrase quantifiée, chaque variable introduite par $\exists$ peut dépendre de toutes celles introduites avant elle, et seulement de celles-là. Échanger $\forall$ et $\exists$ change le sens.
---
