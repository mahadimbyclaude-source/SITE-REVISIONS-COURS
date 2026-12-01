---
titre: De la masse d’un atome à la masse molaire
type: application
notion: Masse molaire
difficulte: Moyen
ordre: 3

enonce: |
  Données : $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹ ; $M(\mathrm{Au}) = 197,0$ g·mol⁻¹ ; masse d’un nucléon : $m_\mathrm{n} = 1,67 \times 10^{-24}$ g.

  1. Un atome de carbone a une masse $m_0 = 1,99 \times 10^{-23}$ g. Retrouver la masse molaire du carbone.
  2. Calculer la masse d’un atome d’or.
  3. Une bague en or pur a une masse de $4,5$ g. Calculer le nombre d’atomes d’or qu’elle contient :
     1. en utilisant la masse d’un atome d’or ;
     2. en calculant d’abord la quantité de matière d’or.
  4. Le noyau d’un atome d’or contient $197$ nucléons.
     1. Estimer la masse d’un atome d’or à partir de la masse d’un nucléon, et comparer avec la question 2.
     2. Expliquer pourquoi la masse molaire de l’or, en g·mol⁻¹, est très proche de son nombre de nucléons.

indices:
  - |
    Une mole contient $N_\mathrm{A}$ atomes, chacun de masse $m_0$ : la masse d’une mole est donc $M = N_\mathrm{A} \times m_0$. Dans l’autre sens, $m_0 = \dfrac{M}{N_\mathrm{A}}$.
  - |
    Pour la question 3.a, le nombre d’atomes est la masse totale divisée par la masse d’un atome. Pour la question 4, la masse d’un atome est presque entièrement celle de son noyau ; calcule ensuite $N_\mathrm{A} \times m_\mathrm{n}$ et regarde ce que vaut ce produit.

correction: |
  > **1. Démarche.** La masse molaire est la masse d’un paquet de $N_\mathrm{A}$ atomes : on multiplie la masse d’un atome par $N_\mathrm{A}$.

  $$
  M(\mathrm{C}) = N_\mathrm{A} \times m_0 = 6,02 \times 10^{23} \times 1,99 \times 10^{-23} \approx 12,0\ \text{g·mol}^{-1}.
  $$

  > **2. Démarche.** On fait le chemin inverse : la masse d’un atome est la masse d’une mole partagée entre les $N_\mathrm{A}$ atomes du paquet.

  $$
  m_0(\mathrm{Au}) = \frac{M(\mathrm{Au})}{N_\mathrm{A}} = \frac{197,0}{6,02 \times 10^{23}} \approx 3,27 \times 10^{-22}\ \text{g}.
  $$

  > **3.a. Démarche.** Si tous les atomes ont la même masse $m_0$, leur nombre est la masse totale divisée par la masse d’un atome.

  $$
  N = \frac{m}{m_0} = \frac{4,5}{3,27 \times 10^{-22}} \approx 1,4 \times 10^{22}\ \text{atomes}.
  $$

  > **3.b. Démarche.** On passe par la quantité de matière, le « carrefour » du chapitre : la masse donne $n$, puis $n$ donne $N$.

  $$
  n = \frac{m}{M} = \frac{4,5}{197,0} \approx 2,3 \times 10^{-2}\ \text{mol}
  $$

  $$
  N = n \times N_\mathrm{A} \approx 2,28 \times 10^{-2} \times 6,02 \times 10^{23} \approx 1,4 \times 10^{22}.
  $$

  Les deux méthodes donnent le même résultat, ce qui est normal : $\dfrac{m}{m_0} = \dfrac{m}{M} \times N_\mathrm{A}$ puisque $m_0 = \dfrac{M}{N_\mathrm{A}}$.

  > **4.a. Démarche.** Les électrons sont environ $2\,000$ fois plus légers que les nucléons : la masse de l’atome est pratiquement celle de ses $197$ nucléons.

  $$
  m_0(\mathrm{Au}) \approx 197 \times 1,67 \times 10^{-24} \approx 3,29 \times 10^{-22}\ \text{g}.
  $$

  On retrouve presque la valeur de la question 2 ($3,27 \times 10^{-22}$ g), avec un écart inférieur à $1\,\%$.

  > **4.b. Démarche.** On écrit $M = N_\mathrm{A} \times m_0$ avec $m_0 \approx A \times m_\mathrm{n}$, puis on calcule ce que vaut une mole de nucléons.

  $$
  \begin{aligned}
  M &\approx N_\mathrm{A} \times 197 \times m_\mathrm{n} \\
  &= 197 \times \left(6,02 \times 10^{23} \times 1,67 \times 10^{-24}\ \text{g}\right) \\
  &\approx 197 \times 1,0\ \text{g}.
  \end{aligned}
  $$

  Une mole de nucléons a une masse d’environ $1$ g. La masse molaire de l’or vaut donc environ $197$ g·mol⁻¹, c’est-à-dire son nombre de nucléons. Ce n’est pas un hasard : la valeur de $N_\mathrm{A}$ a été choisie pour qu’il en soit ainsi.

  **À retenir.** $M = N_\mathrm{A} \times m_0$ relie l’échelle microscopique (la masse d’une entité) à l’échelle macroscopique (la masse d’une mole). Comme une mole de nucléons pèse environ $1$ g, la masse molaire d’un atome, en g·mol⁻¹, est proche de son nombre de nucléons.
---
