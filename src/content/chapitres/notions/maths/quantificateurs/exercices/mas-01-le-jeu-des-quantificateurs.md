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

  Pour montrer qu’une phrase qui commence par « pour tout » est fausse, il suffit d’un contre-exemple.

  **Contre-exemple.** On prend $x = -1$. Un carré est positif ou nul, donc aucun réel $y$ ne vérifie $y^2 = -1$.

  **Conclusion.** La proposition 1 est **fausse**.

  > **2. Démarche.** On cherche un $y$ qui marche pour tous les $x$.

  **Étape 1 : proposer un $y$.** On prend $y = 1$. Ce choix ne dépend pas de $x$.

  **Étape 2 : vérifier pour tous les $x$.** Pour tout réel $x$, $xy = x \times 1 = x$.

  **Conclusion.** La proposition 2 est **vraie**.

  > **3. Démarche.** $\varepsilon$ est donné d’abord ; on choisit $n$ en fonction de $\varepsilon$.

  **Étape 1 : choisir $n$.** Soit $\varepsilon > 0$. On admet qu’il existe un entier naturel $n$ tel que $n > \dfrac{1}{\varepsilon}$. Comme $\dfrac{1}{\varepsilon} > 0$, on a $n > 0$, donc $n \in \N^*$.

  **Étape 2 : vérifier.** On multiplie l’inégalité $\dfrac{1}{\varepsilon} < n$ par $\dfrac{\varepsilon}{n} > 0$ :

  $$
  \frac{1}{n} < \varepsilon.
  $$

  **Conclusion.** La proposition 3 est **vraie**. L’entier $n$ dépend de $\varepsilon$ : plus $\varepsilon$ est petit, plus $n$ est grand.

  > **4. Démarche.** On montre la négation : $\forall n \in \N^*,\ \exists \varepsilon > 0,\ \dfrac{1}{n} \geq \varepsilon$.

  **Étape 1 : fixer $n$.** Soit $n \in \N^*$ quelconque.

  **Étape 2 : trouver un $\varepsilon$ qui pose problème.** On prend $\varepsilon = \dfrac{1}{n}$, qui est strictement positif. On a $\dfrac{1}{n} = \varepsilon$, donc l’inégalité stricte $\dfrac{1}{n} < \varepsilon$ est fausse.

  **Conclusion.** Aucun entier $n$ ne convient pour tous les $\varepsilon$ : la proposition 4 est **fausse**. On a seulement échangé les deux quantificateurs de la proposition 3.

  > **5. Démarche.** On minore $y^2 - 2y$ par un nombre qui ne dépend pas de $y$.

  **Étape 1 : minorer $y^2 - 2y$.** On met l’expression sous forme canonique. Pour tout réel $y$ :

  $$
  \begin{aligned}
  y^2 - 2y &= (y - 1)^2 - 1 \\
  &\geq -1,
  \end{aligned}
  $$

  car un carré est positif ou nul.

  **Étape 2 : choisir $x$.** On prend $x = -1$, qui ne dépend pas de $y$. D’après l’étape 1, $x \leq y^2 - 2y$ pour tout réel $y$.

  **Conclusion.** La proposition 5 est **vraie**.

  > **6. Démarche.** Pour $x$ donné, on choisit $y$ pour que $x + y$ soit inférieur à tous les carrés.

  **Étape 1 : choisir $y$.** Soit $x \in \R$. On prend $y = -x$ : ce choix peut dépendre de $x$, mais pas de $z$.

  **Étape 2 : vérifier pour tous les $z$.** Pour tout réel $z$ :

  $$
  x + y = 0 \leq z^2.
  $$

  **Conclusion.** La proposition 6 est **vraie**.

  > **7. Démarche.** Pour chaque $x$, le nombre $c$ peut dépendre de $x$.

  Soit $x \in \R$. On prend $c = f(x)$ : on a bien $f(x) = c$.

  **Conclusion.** (ii) est vraie pour toute fonction $f$. Le nombre $c$ peut changer avec $x$ : cette phrase ne dit donc rien de particulier sur $f$.

  > **8. Démarche.** On montre les deux implications.

  **Étape 1 : si (i) est vraie, alors (iii) est vraie.** Il existe un réel $c$ tel que $f(x) = c$ pour tout réel $x$. Soit $x$ et $y$ deux réels :

  $$
  f(x) = c
  \qquad\text{et}\qquad
  f(y) = c,
  $$

  donc $f(x) = f(y)$. La proposition (iii) est vraie.

  **Étape 2 : si (iii) est vraie, alors (i) est vraie.** On pose $c = f(0)$. Soit $x$ un réel. On applique (iii) avec $y = 0$ :

  $$
  f(x) = f(0) = c.
  $$

  Le réel $c$ ne dépend pas de $x$ : la proposition (i) est vraie.

  **Conclusion.** (i) et (iii) sont équivalentes : les deux disent que $f$ est constante.

  > **9. Démarche.** On échange les quantificateurs et on nie l’égalité.

  On change chaque $\forall$ en $\exists$, chaque $\exists$ en $\forall$, et $=$ en $\neq$.

  - Négation de (i) : $\forall c \in \R,\ \exists x \in \R,\ f(x) \neq c$.
  - Négation de (iii) : $\exists x \in \R,\ \exists y \in \R,\ f(x) \neq f(y)$.

  **Conclusion.** Les deux négations disent que $f$ n’est pas constante.

  > **10. Démarche.** Pour $\varepsilon$ donné, on cherche un rang $N$ qui dépend de $\varepsilon$.

  **Étape 1 : choisir $N$.** Soit $\varepsilon > 0$. On prend un entier naturel $N$ tel que $N > \dfrac{1}{\varepsilon}$.

  **Étape 2 : vérifier pour tout $n \geq N$.** Soit $n \geq N$. Alors

  $$
  n + 1 > N > \frac{1}{\varepsilon}.
  $$

  Ces nombres sont strictement positifs, donc on peut passer aux inverses, ce qui change le sens :

  $$
  |u_n| = \frac{1}{n + 1} < \varepsilon.
  $$

  **Conclusion.** La suite $(u_n)$ tend vers $0$.

  > **11. Démarche.** On nie, puis on trouve un $\varepsilon$ que la suite ne respecte jamais.

  **Étape 1 : écrire la négation.** On échange les quantificateurs, et $<$ devient $\geq$ :

  $$
  \exists \varepsilon > 0,\ \forall N \in \N,\ \exists n \geq N,\ |u_n| \geq \varepsilon.
  $$

  **Étape 2 : l’appliquer à $(v_n)$.** On prend $\varepsilon = \dfrac{1}{2}$. Soit $N \in \N$. On prend $n = N$ : on a bien $n \geq N$, et

  $$
  |v_n| = \left|(-1)^N\right| = 1 \geq \frac{1}{2}.
  $$

  **Conclusion.** La suite $(v_n)$ ne tend pas vers $0$.

  > **12. Démarche.** On raisonne par l’absurde, sur un $n \geq N$ quelconque.

  **Étape 1 : raisonnement par l’absurde.** Soit $n \geq N$. On suppose que $u_n \neq 0$.

  **Étape 2 : choisir $\varepsilon$.** On prend $\varepsilon = |u_n|$, qui est strictement positif. L’hypothèse est vraie pour tous les $\varepsilon > 0$, donc pour celui-là :

  $$
  |u_n| < \varepsilon = |u_n|.
  $$

  Un nombre n’est pas strictement inférieur à lui-même : c’est impossible.

  **Conclusion.** $u_n = 0$ pour tout $n \geq N$. En échangeant « $\exists N$ » et « $\forall \varepsilon$ », on obtient une propriété beaucoup plus forte : la suite est nulle à partir du rang $N$.

  **À retenir.** Dans une phrase quantifiée, chaque variable introduite par $\exists$ peut dépendre de toutes celles introduites avant elle, et seulement de celles-là. Échanger $\forall$ et $\exists$ change le sens.
---
