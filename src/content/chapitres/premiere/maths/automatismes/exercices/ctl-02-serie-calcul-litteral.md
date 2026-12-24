---
titre: Série 2 — calcul littéral et équations
type: controle
difficulte: Moyen
duree_estimee: 15
chapitres_mobilises:
  - automatismes
ordre: 2

enonce: |
  Sans calculatrice, répondre à chaque question.

  1. Développer $(x - 4)(2x + 1)$.
  2. Développer $(3x - 2)^2$.
  3. Factoriser $x^2 - 49$.
  4. Factoriser $4x^2 - 12x + 9$.
  5. Factoriser $(x - 1)(2x + 3) + (x - 1)(x - 5)$.
  6. Résoudre $5x - 3 = 2x + 9$.
  7. Résoudre $(x - 2)(3x + 6) = 0$.
  8. Résoudre $x^2 - 3x - 10 = 0$.
  9. Résoudre $-2x + 6 \leq 0$.
  10. Résoudre le système $\begin{cases} x + y = 10 \\ 2x - y = 2 \end{cases}$.

indices:
  - |
    Piste générale : cherche d’abord une identité remarquable ou un facteur commun avant de développer.
  - |
    Plus précis : pour la 8, cherche deux nombres de somme $3$ et de produit $-10$. Pour la 9, attention au sens de l’inégalité.

correction: |
  > **1. Démarche.** On utilise la double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la seconde. Puis on réduit.

  $$
  \begin{aligned}
  (x - 4)(2x + 1) &= x \times 2x + x \times 1 - 4 \times 2x - 4 \times 1 \\
  &= 2x^2 + x - 8x - 4 \\
  &= 2x^2 - 7x - 4.
  \end{aligned}
  $$

  > **2. Démarche.** On applique $(a - b)^2 = a^2 - 2ab + b^2$ avec $a = 3x$ et $b = 2$.

  $$
  \begin{aligned}
  (3x - 2)^2 &= (3x)^2 - 2 \times 3x \times 2 + 2^2 \\
  &= 9x^2 - 12x + 4.
  \end{aligned}
  $$

  > **3. Démarche.** On reconnaît une différence de deux carrés, car $49 = 7^2$ : $a^2 - b^2 = (a - b)(a + b)$.

  $$
  x^2 - 49 = x^2 - 7^2 = (x - 7)(x + 7).
  $$

  > **4. Démarche.** On repère deux carrés, $4x^2 = (2x)^2$ et $9 = 3^2$, et on contrôle le double produit : $2 \times 2x \times 3 = 12x$.

  $$
  \begin{aligned}
  4x^2 - 12x + 9 &= (2x)^2 - 2 \times 2x \times 3 + 3^2 \\
  &= (2x - 3)^2.
  \end{aligned}
  $$

  > **5. Démarche.** Le facteur $(x - 1)$ est commun aux deux produits : on le met en facteur, puis on réduit ce qui reste dans les crochets.

  $$
  \begin{aligned}
  & (x - 1)(2x + 3) + (x - 1)(x - 5) \\
  =\ & (x - 1)\left[(2x + 3) + (x - 5)\right] \\
  =\ & (x - 1)(3x - 2).
  \end{aligned}
  $$

  > **6. Démarche.** On regroupe les termes en $x$ d’un côté et les nombres de l’autre.

  $$
  \begin{aligned}
  & 5x - 3 = 2x + 9 \\
  \iff\ & 5x - 2x = 9 + 3 \\
  \iff\ & 3x = 12 \\
  \iff\ & x = 4.
  \end{aligned}
  $$

  Donc $S = \{4\}$. *Vérification :* $5 \times 4 - 3 = 17$ et $2 \times 4 + 9 = 17$.

  > **7. Démarche.** Un produit est nul si et seulement si **l’un de ses facteurs** est nul. On ne développe surtout pas.

  $$
  \begin{aligned}
  & (x - 2)(3x + 6) = 0 \\
  \iff\ & x - 2 = 0 \ \text{ ou } \ 3x + 6 = 0 \\
  \iff\ & x = 2 \ \text{ ou } \ x = -2.
  \end{aligned}
  $$

  Donc $S = \{-2\,;\,2\}$.

  > **8. Démarche.** Le coefficient de $x^2$ est $1$ : on cherche deux nombres dont la somme est $-b = 3$ et le produit $c = -10$.

  Le produit est négatif, donc les deux nombres sont de signes contraires. Les nombres $5$ et $-2$ conviennent : $5 + (-2) = 3$ et $5 \times (-2) = -10$. Donc $x^2 - 3x - 10 = (x - 5)(x + 2)$.

  L’équation a pour solutions $5$ et $-2$ : $S = \{-2\,;\,5\}$.

  > **9. Démarche.** On isole $x$. En divisant par $-2$, nombre négatif, on change le sens de l’inégalité.

  $$
  \begin{aligned}
  & -2x + 6 \leq 0 \\
  \iff\ & -2x \leq -6 \\
  \iff\ & x \geq \frac{-6}{-2} \\
  \iff\ & x \geq 3.
  \end{aligned}
  $$

  Donc $S = \interfo{3}{+\infty}$.

  > **10. Démarche.** Les coefficients de $y$ sont opposés : on additionne les deux équations pour éliminer $y$ ($L_2 \leftarrow L_1 + L_2$).

  $$
  \begin{aligned}
  & \begin{cases} x + y = 10 \\ 2x - y = 2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x + y = 10 \\ 3x = 12 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 4 + y = 10 \\ x = 4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 4 \\ y = 6 \end{cases}
  \end{aligned}
  $$

  Donc $S = \{(4\,;\,6)\}$. *Vérification :* $4 + 6 = 10$ et $2 \times 4 - 6 = 2$.

  **À retenir.** Avant de calculer, on se demande quelle est la **forme** de l’expression : identité remarquable, facteur commun, produit nul… Une équation du second degré se résout plus vite avec la somme et le produit des racines quand les coefficients sont simples.
---
