---
titre: L’atmosphère découpée en tranches
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - fluides-au-repos
  - Suites (spé maths)
ordre: 3
enonce: |
  Dans l’eau, la pression augmente régulièrement avec la profondeur, car la masse volumique de l’eau ne varie pas. Dans l’air, c’est différent : l’air est compressible, et sa masse volumique diminue avec l’altitude. Comment varie alors la pression atmosphérique ?

  Données : au niveau du sol, $P_0 = 1,013 \times 10^{5}$ Pa et $\rho_0 = 1,2$ kg·m⁻³ ; $g = 9,8$ N·kg⁻¹. On suppose la température de l’air constante, et la loi de la statique des fluides applicable dans une tranche d’air de faible épaisseur, où la masse volumique est presque constante.

  **Partie A. Le modèle naïf**

  1. On suppose d’abord que l’air garde partout la masse volumique $\rho_0$. Exprimer la pression à l’altitude $z$. À quelle altitude $H$ la pression deviendrait-elle nulle ? Commenter.

  **Partie B. L’atmosphère en tranches**

  On découpe l’atmosphère en tranches horizontales d’épaisseur $\Delta z = 100$ m. On note $P_n$ la pression à l’altitude $n \times 100$ m, et $\rho_n$ la masse volumique de l’air à cette altitude.

  2. À température constante, la loi de Mariotte montre que la masse volumique d’un gaz est proportionnelle à sa pression. Justifier que $\rho_n = \rho_0 \times \dfrac{P_n}{P_0}$.
  3. En appliquant la loi de la statique des fluides dans la tranche comprise entre les altitudes $n \times 100$ m et $(n + 1) \times 100$ m, avec la masse volumique $\rho_n$, montrer que $P_{n+1} = (1 - a)\,P_n$, où $a = \dfrac{\rho_0\,g\,\Delta z}{P_0}$. Calculer $a$.
  4. Quelle est la nature de la suite $(P_n)$ ? Exprimer $P_n$ en fonction de $n$.
  5. Calculer la pression à $1\,000$ m, à $5\,000$ m, et au sommet de l’Everest ($8\,849$ m). Comparer aux valeurs mesurées : $9,0 \times 10^{4}$ Pa, $5,4 \times 10^{4}$ Pa et $3,3 \times 10^{4}$ Pa.
  6. À l’aide de la calculatrice, déterminer à partir de quelle altitude la pression est inférieure à la moitié de sa valeur au sol.
  7. Dans ce modèle, la pression s’annule-t-elle à une certaine altitude ? Comparer au modèle naïf.

  **Partie C. Une conséquence**

  8. Au sommet de l’Everest, quelle fraction du dioxygène disponible au niveau de la mer reste-t-il dans un même volume d’air inspiré ? Pourquoi les alpinistes utilisent-ils souvent des bouteilles d’oxygène ?
indices:
  - |
    Piste générale : pour une même masse d’air, $P\,V$ est constant, et $\rho = \dfrac{m}{V}$ ; donc $\dfrac{\rho}{P}$ est constant. Dans une tranche, $P_{n+1} - P_n = -\rho_n\,g\,\Delta z$.
  - |
    Plus précis : $P_{n+1} = P_n - \rho_0\,\dfrac{P_n}{P_0}\,g\,\Delta z = P_n\,(1 - a)$, avec $a \approx 0,0116$. La suite est géométrique de raison $0,9884$ : $P_n = P_0 \times 0,9884^n$. Pour l’Everest, $n \approx 88,5$.
correction: |
  > **1. Démarche.** Loi de la statique avec $\rho = \rho_0$ constante, entre le sol ($z = 0$) et l’altitude $z$.

  $P(z) - P_0 = \rho_0\,g\,(0 - z)$, donc $P(z) = P_0 - \rho_0\,g\,z$. La pression s’annulerait pour

  $$
  H = \frac{P_0}{\rho_0\,g} = \frac{1,013 \times 10^{5}}{1,2 \times 9,8} \approx 8,6 \times 10^{3}\ \text{m}.
  $$

  Ce modèle prévoit qu’il n’y a plus d’air au-dessus de $8,6$ km, sous le sommet de l’Everest : c’est faux, des avions volent à $11$ km. L’hypothèse d’une masse volumique constante n’est pas valable pour un gaz.

  > **2. Démarche.** On suit une même masse d’air $m$ : $P\,V$ est constant (Mariotte) et $\rho = \dfrac{m}{V}$.

  Pour une masse d’air $m$ : $V = \dfrac{m}{\rho}$, donc $P \times \dfrac{m}{\rho}$ est constant, c’est-à-dire que $\dfrac{P}{\rho}$ est constant. Ainsi $\dfrac{\rho_n}{P_n} = \dfrac{\rho_0}{P_0}$, soit $\rho_n = \rho_0 \times \dfrac{P_n}{P_0}$.

  > **3. Démarche.** Dans la tranche, on prend la masse volumique constante égale à $\rho_n$, et on applique la loi entre le bas (altitude $z_n$) et le haut ($z_n + \Delta z$).

  $$
  P_{n+1} - P_n = \rho_n\,g\,\left(z_n - (z_n + \Delta z)\right) = -\rho_0\,\frac{P_n}{P_0}\,g\,\Delta z \iff P_{n+1} = \left(1 - \frac{\rho_0\,g\,\Delta z}{P_0}\right)P_n.
  $$

  $a = \dfrac{1,2 \times 9,8 \times 100}{1,013 \times 10^{5}} \approx 0,0116$.

  > **4. Démarche.** On reconnaît la forme $P_{n+1} = q \times P_n$.

  $(P_n)$ est une suite géométrique de premier terme $P_0$ et de raison $q = 1 - a \approx 0,9884$. Donc $P_n = P_0 \times 0,9884^n$.

  > **5. Démarche.** On calcule $n = \dfrac{z}{100}$ pour chaque altitude, puis $P_n$.

  | Altitude | $n$ | $P_n$ (Pa) | Valeur mesurée (Pa) |
  | --- | --- | --- | --- |
  | $1\,000$ m | $10$ | $9,0 \times 10^{4}$ | $9,0 \times 10^{4}$ |
  | $5\,000$ m | $50$ | $5,6 \times 10^{4}$ | $5,4 \times 10^{4}$ |
  | $8\,849$ m | $88,5$ | $3,6 \times 10^{4}$ | $3,3 \times 10^{4}$ |

  L’accord est bon. L’écart en altitude vient surtout de la température, qui diminue avec l’altitude dans l’atmosphère réelle (l’air froid est plus dense, la pression diminue plus vite).

  > **6. Démarche.** On cherche le plus petit $n$ tel que $0,9884^n < 0,5$, par essais à la calculatrice (ou avec le tableau de valeurs de la suite).

  $0,9884^{59} \approx 0,503$ et $0,9884^{60} \approx 0,497$ : la pression passe sous la moitié de sa valeur au sol entre $5\,900$ m et $6\,000$ m.

  > **7. Démarche.** On regarde si un terme d’une suite géométrique de raison strictement comprise entre $0$ et $1$ peut être nul.

  $P_n = P_0 \times 0,9884^n$ est toujours strictement positif : la pression diminue sans jamais s’annuler. Elle est divisée par $2$ environ tous les $5,9$ km. Contrairement au modèle naïf, il n’y a pas de « bord » de l’atmosphère : elle devient de plus en plus ténue.

  > **8. Démarche.** À température constante, la masse volumique (donc la quantité de dioxygène dans un volume donné) est proportionnelle à la pression.

  $\dfrac{\rho}{\rho_0} = \dfrac{P}{P_0} \approx \dfrac{3,3 \times 10^{4}}{1,013 \times 10^{5}} \approx 0,33$ (valeur mesurée). À chaque inspiration, l’alpiniste ne reçoit qu’environ un tiers du dioxygène qu’il recevrait au niveau de la mer : son organisme manque de dioxygène, d’où l’usage de bouteilles.

  **À retenir.** Dans un liquide, la masse volumique est constante et la pression varie linéairement avec la profondeur. Dans un gaz, la masse volumique est proportionnelle à la pression : en découpant l’atmosphère en tranches, on obtient une suite géométrique, et la pression diminue sans jamais s’annuler.
---
