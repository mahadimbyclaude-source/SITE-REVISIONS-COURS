---
titre: Tirer le maximum d’une pile
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - energie-electrique
  - Second degré (spé maths)
ordre: 1
enonce: |
  Une source réelle de tension, de force électromotrice $E = 12$ V et de résistance interne $r = 2,0$ Ω, alimente un conducteur ohmique de résistance $R$ réglable. On cherche la valeur de $R$ qui permet de recevoir la plus grande puissance possible.

  **Partie A. Les grandeurs électriques**

  1. Montrer que l’intensité du courant vaut $I = \dfrac{E}{R + r}$.
  2. En déduire que la puissance reçue par le conducteur ohmique s’écrit $\mathcal{P}(R) = \dfrac{E^2\,R}{(R + r)^2}$.
  3. Calculer $I$ et $\mathcal{P}$ pour $R = 0,5$ Ω ; $1,0$ Ω ; $2,0$ Ω ; $4,0$ Ω et $8,0$ Ω. Que remarque-t-on ?

  **Partie B. Le maximum**

  4. Montrer que, pour tout $R > 0$, $(R + r)^2 - 4\,r\,R = (R - r)^2$.
  5. En déduire que $\mathcal{P}(R) \leq \dfrac{E^2}{4r}$, avec égalité si et seulement si $R = r$. Calculer cette puissance maximale.
  6. Interpréter les cas extrêmes : $R$ très petit (court-circuit) et $R$ très grand. Pourquoi la puissance reçue est-elle faible dans les deux cas ?

  **Partie C. Le rendement**

  7. Le rendement de la source est le rapport de la puissance qu’elle fournit au circuit à la puissance qu’elle convertit, $E \times I$. Montrer que $\eta = \dfrac{R}{R + r}$. Que vaut le rendement quand la puissance reçue est maximale ? Que devient la puissance perdue par effet Joule dans la source ?
  8. Le réseau électrique doit-il fonctionner « à puissance maximale », avec une résistance de l’installation égale à la résistance interne des centrales ? Justifier.
indices:
  - |
    Piste générale : la tension aux bornes de la source vaut $U = E - r\,I$, et celle aux bornes du conducteur ohmique $U = R\,I$ : c’est la même tension. La puissance reçue par un conducteur ohmique vaut $\mathcal{P} = R\,I^2$.
  - |
    Plus précis : $(R + r)^2 \geq 4\,r\,R$ donne $\dfrac{R}{(R + r)^2} \leq \dfrac{1}{4r}$. Pour le rendement : $\eta = \dfrac{U\,I}{E\,I} = \dfrac{R\,I}{(R + r)\,I}$.
correction: |
  > **1. Démarche.** Les deux dipôles sont branchés l’un sur l’autre : ils ont la même tension et sont traversés par le même courant.

  $U = E - r\,I$ (source) et $U = R\,I$ (conducteur ohmique) : $U$ et $I$ vérifient un système. On remplace $U$ par $R\,I$ dans la première équation, ce qui donne $(R + r)\,I = E$ :

  $$
  \begin{cases} U = E - r\,I \\ U = R\,I \end{cases}
  \iff
  \begin{cases} R\,I = E - r\,I \\ U = R\,I \end{cases}
  \iff
  \begin{cases} I = \dfrac{E}{R + r} \\[4pt] U = \dfrac{R\,E}{R + r} \end{cases}
  $$

  Donc $I = \dfrac{E}{R + r}$.

  > **2. Démarche.** $\mathcal{P} = R\,I^2$, en remplaçant $I$.

  $$
  \mathcal{P}(R) = R \times \left(\frac{E}{R + r}\right)^2 = \frac{E^2\,R}{(R + r)^2}.
  $$

  > **3. Démarche.** On applique les formules pour chaque valeur.

  | $R$ (Ω) | $0,5$ | $1,0$ | $2,0$ | $4,0$ | $8,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $I$ (A) | $4,8$ | $4,0$ | $3,0$ | $2,0$ | $1,2$ |
  | $\mathcal{P}$ (W) | $11,5$ | $16$ | $18$ | $16$ | $11,5$ |

  L’intensité diminue quand $R$ augmente, mais la puissance passe par un maximum, apparemment pour $R = 2,0$ Ω $= r$. On remarque aussi que $R = 0,5$ Ω et $R = 8,0$ Ω donnent la même puissance, de même que $1,0$ Ω et $4,0$ Ω.

  > **4. Démarche.** On développe les deux membres.

  $(R + r)^2 - 4\,r\,R = R^2 + 2\,r\,R + r^2 - 4\,r\,R = R^2 - 2\,r\,R + r^2 = (R - r)^2$.

  > **5. Démarche.** Un carré est positif : $(R + r)^2 \geq 4\,r\,R$ ; on divise par $(R + r)^2 > 0$.

  $(R - r)^2 \geq 0$, donc $(R + r)^2 \geq 4\,r\,R$, d’où $\dfrac{R}{(R + r)^2} \leq \dfrac{1}{4r}$ et $\mathcal{P}(R) \leq \dfrac{E^2}{4r}$. L’égalité a lieu si et seulement si $(R - r)^2 = 0$, c’est-à-dire $R = r$. La puissance maximale vaut

  $$
  \mathcal{P}_\text{max} = \frac{E^2}{4r} = \frac{12^2}{4 \times 2,0} = 18\ \text{W}.
  $$

  > **6. Démarche.** On regarde ce que deviennent $I$ et $U$ dans chaque cas, puisque $\mathcal{P} = U\,I$.

  - $R$ très petit : $I$ tend vers $\dfrac{E}{r} = 6,0$ A, mais la tension $U = R\,I$ tend vers $0$ : la puissance reçue $U\,I$ est faible. Presque toute la puissance est dissipée dans la source, qui chauffe.
  - $R$ très grand : $U$ tend vers $E$, mais $I$ tend vers $0$ : la puissance est encore faible.

  Le maximum est un compromis entre une tension et une intensité toutes deux « moyennes ».

  > **7. Démarche.** $\eta = \dfrac{\mathcal{P}_\text{fournie}}{\mathcal{P}_\text{convertie}} = \dfrac{U\,I}{E\,I}$, avec $U = R\,I$ et $E = (R + r)\,I$.

  $$
  \eta = \frac{R\,I \times I}{(R + r)\,I \times I} = \frac{R}{R + r}.
  $$

  Pour $R = r$, $\eta = \dfrac{1}{2}$ : la moitié de la puissance convertie est perdue par effet Joule dans la source. Avec les valeurs de l’énoncé : $E\,I = 12 \times 3,0 = 36$ W convertis, dont $18$ W reçus et $r\,I^2 = 2,0 \times 3,0^2 = 18$ W dissipés dans la source.

  > **8. Démarche.** On compare ce qui importe pour le réseau : la puissance maximale ou le rendement.

  Non. Fonctionner à puissance maximale gaspillerait la moitié de l’énergie dans les centrales et les lignes, qui chaufferaient énormément. Pour le réseau, c’est le rendement qui compte : on choisit des installations dont la résistance est très grande devant la résistance interne des sources, ce qui donne un rendement proche de $1$. La recherche de la puissance maximale n’a de sens que lorsque la source est faible et que l’on veut en tirer le plus possible (par exemple un capteur ou une antenne).

  **À retenir.** Une source réelle de résistance interne $r$ fournit la puissance maximale $\dfrac{E^2}{4r}$ à un conducteur ohmique de résistance $R = r$, mais avec un rendement de seulement $50$ %. Puissance maximale et bon rendement sont deux objectifs différents.
---
